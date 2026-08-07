import { Router } from 'express';

const router = Router();

const feedbackStore: Array<{
  id: string;
  category: string;
  rating: number;
  comments: string;
  userRole: string;
  userEmail: string;
  timestamp: string;
}> = [];

router.post('/submit', (req, res) => {
  const { category, rating, comments, userRole, userEmail } = req.body;
  
  if (!comments) {
    res.status(400).json({ error: 'Comments are required' });
    return;
  }

  const newFeedback = {
    id: `fb-${Date.now()}`,
    category: category || 'General',
    rating: Number(rating) || 5,
    comments,
    userRole: userRole || 'User',
    userEmail: userEmail || 'anonymous@university.edu',
    timestamp: new Date().toISOString(),
  };

  feedbackStore.push(newFeedback);

  res.status(201).json({
    message: 'Feedback submitted successfully. Thank you for helping improve MenteX!',
    feedback: newFeedback,
  });
});

router.get('/list', (req, res) => {
  res.json({ feedback: feedbackStore });
});

export default router;
