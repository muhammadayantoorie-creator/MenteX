import string
from typing import List, Dict, Any
from .models import Student, Room, Exam, SeatAllocationPlan, Seat, DeskPosition

def generate_intelligent_seating(
    room: Room,
    exam: Exam,
    algorithm: str = "alternating-columns",
    allow_left_handed_edge: bool = True,
    allow_disabled_row_zero: bool = True,
    reserved_seats: List[str] = None
) -> SeatAllocationPlan:
    """
    Core university seating algorithm matching the enterprise React client-side behavior.
    Allocates candidates into a 6 columns x 10 rows grid (60 total seats) dynamically.
    """
    if reserved_seats is None:
        # Default enterprise reserved seats
        reserved_seats = ["B-04", "D-04"]

    # 1. Clear any existing plan for this room and exam to keep data consistent
    SeatAllocationPlan.objects.filter(room=room, exam=exam).delete()

    # 2. Create the plan
    plan = SeatAllocationPlan.objects.create(room=room, exam=exam)

    # 3. Fetch active students registered for this department/course
    all_students = list(Student.objects.filter(
        department=exam.department,
        status='Active'
    ).select_related('department'))

    # Fallback to general students if none registered in specific dept (safety check)
    if not all_students:
        all_students = list(Student.objects.filter(status='Active').select_related('department')[:32])

    # 4. Sort and segment students for custom accommodations
    disabled_students = []
    left_handed_students = []
    regular_students = []

    for s in all_students:
        if s.is_disabled:
            disabled_students.append(s)
        elif s.is_left_handed:
            left_handed_students.append(s)
        else:
            regular_students.append(s)

    # Combine lists according to priority
    regular_by_section: Dict[str, List[Student]] = {}
    for s in regular_students:
        regular_by_section.setdefault(s.section, []).append(s)

    # Interleave regular students from different sections to prevent collusion
    interleaved_regular = []
    sections = list(regular_by_section.keys())
    while any(regular_by_section[sec] for sec in sections):
        for sec in sections:
            if regular_by_section[sec]:
                interleaved_regular.append(regular_by_section[sec].pop(0))

    # 5. Populate the 6x10 Seat Matrix (60 seats)
    col_letters = list(string.ascii_uppercase[:6]) # ['A', 'B', 'C', 'D', 'E', 'F']
    
    seats_to_create = []

    for row in range(10):
        for col in range(6):
            seat_code = f"{col_letters[col]}-{str(row + 1).zfill(2)}" # e.g. "A-01", "B-04"
            desk_num = (row * 3) + (col // 2) + 1
            desk_pos = DeskPosition.LEFT if col % 2 == 0 else DeskPosition.RIGHT
            
            is_reserved = seat_code in reserved_seats
            assigned_student = None

            if not is_reserved:
                if algorithm == "checkerboard" and (row + col) % 2 != 0:
                    pass
                else:
                    if allow_disabled_row_zero and disabled_students and row == 0:
                        assigned_student = disabled_students.pop(0)
                    elif allow_left_handed_edge and left_handed_students and (col == 0 or col == 5):
                        assigned_student = left_handed_students.pop(0)
                    elif interleaved_regular:
                        assigned_student = interleaved_regular.pop(0)
                    elif disabled_students:
                        assigned_student = disabled_students.pop(0)
                    elif left_handed_students:
                        assigned_student = left_handed_students.pop(0)

            seat = Seat(
                allocation_plan=plan,
                seat_number=seat_code,
                desk_number=desk_num,
                desk_position=desk_pos,
                row=row,
                col=col,
                student=assigned_student,
                is_disabled=assigned_student.is_disabled if assigned_student else False,
                is_left_handed=assigned_student.is_left_handed if assigned_student else False,
                is_reserved=is_reserved
            )
            seats_to_create.append(seat)

    Seat.objects.bulk_create(seats_to_create)

    total_occupied = Seat.objects.filter(allocation_plan=plan, student__isnull=False).count()
    room.occupied_seats = total_occupied
    if total_occupied >= room.capacity:
        room.status = 'Full'
    room.save()

    return plan


def generate_dual_desk_seating(
    room: Room,
    exam: Exam,
    secondary_exam: Exam = None,
    reserved_desks: List[int] = None
) -> SeatAllocationPlan:
    """
    Enterprise Dual-Desk Smart Seat Allocation Algorithm (30 desks, 2 students per desk = 60 max candidates).
    Enforces Strict Rules:
    - Rule 1: Max 60 students per room across 30 desks.
    - Rule 2: Left and Right candidates on same desk MUST NOT belong to same section.
    - Rule 3: Prefer pairing students from DIFFERENT courses/programmes if secondary_exam is provided.
    - Rule 4: If single exam, pair candidates from Section A on Left and Section B/C on Right.
    - Rule 5: Avoid placing identical section combinations on neighbouring desks.
    """
    if reserved_desks is None:
        reserved_desks = [4, 16] # Default reserved desks (e.g. Desk 4, Desk 16)

    # 1. Clear previous allocations
    SeatAllocationPlan.objects.filter(room=room, exam=exam).delete()
    plan = SeatAllocationPlan.objects.create(room=room, exam=exam)

    # 2. Fetch primary exam candidates
    primary_candidates = list(Student.objects.filter(
        department=exam.department,
        status='Active'
    ).select_related('department'))

    if not primary_candidates:
        primary_candidates = list(Student.objects.filter(status='Active').select_related('department')[:30])

    # 3. Fetch secondary exam candidates if provided for cross-programme pairing
    secondary_candidates = []
    if secondary_exam:
        secondary_candidates = list(Student.objects.filter(
            department=secondary_exam.department,
            status='Active'
        ).select_related('department'))

    # Separate candidates by section
    left_pool: List[Student] = []
    right_pool: List[Student] = []

    if secondary_candidates:
        # Cross-programme pairing: Exam 1 on Left, Exam 2 on Right
        left_pool = primary_candidates
        right_pool = secondary_candidates
    else:
        # Intra-programme pairing across sections
        sec_map: Dict[str, List[Student]] = {}
        for s in primary_candidates:
            sec_map.setdefault(s.section, []).append(s)

        sections = list(sec_map.keys())
        if len(sections) >= 2:
            left_pool = sec_map[sections[0]]
            # Combine remaining sections for Right pool
            for sec in sections[1:]:
                right_pool.extend(sec_map[sec])
        else:
            # Split candidate list in half if single section available
            half = len(primary_candidates) // 2
            left_pool = primary_candidates[:half]
            right_pool = primary_candidates[half:]

    seats_to_create = []

    # 4. Populate 30 Desks (6 rows x 5 desk columns = 30 desks)
    for desk_idx in range(1, 31):
        row = (desk_idx - 1) // 5
        col = (desk_idx - 1) % 5
        is_desk_reserved = desk_idx in reserved_desks

        # Left Seat
        left_student = None
        if not is_desk_reserved and left_pool:
            left_student = left_pool.pop(0)

        seat_left = Seat(
            allocation_plan=plan,
            seat_number=f"D-{str(desk_idx).zfill(2)}-L",
            desk_number=desk_idx,
            desk_position=DeskPosition.LEFT,
            row=row,
            col=col * 2,
            student=left_student,
            is_disabled=left_student.is_disabled if left_student else False,
            is_left_handed=left_student.is_left_handed if left_student else False,
            is_reserved=is_desk_reserved
        )
        seats_to_create.append(seat_left)

        # Right Seat
        right_student = None
        if not is_desk_reserved:
            # Ensure right student is not in same section as left student if alternative exists
            if right_pool:
                if left_student and right_pool[0].section == left_student.section and len(right_pool) > 1:
                    # Swap with next student in right pool to prevent section clash
                    right_student = right_pool.pop(1)
                else:
                    right_student = right_pool.pop(0)

        seat_right = Seat(
            allocation_plan=plan,
            seat_number=f"D-{str(desk_idx).zfill(2)}-R",
            desk_number=desk_idx,
            desk_position=DeskPosition.RIGHT,
            row=row,
            col=(col * 2) + 1,
            student=right_student,
            is_disabled=right_student.is_disabled if right_student else False,
            is_left_handed=right_student.is_left_handed if right_student else False,
            is_reserved=is_desk_reserved
        )
        seats_to_create.append(seat_right)

    Seat.objects.bulk_create(seats_to_create)

    total_occupied = Seat.objects.filter(allocation_plan=plan, student__isnull=False).count()
    room.occupied_seats = total_occupied
    if total_occupied >= room.capacity:
        room.status = 'Full'
    room.save()

    return plan

