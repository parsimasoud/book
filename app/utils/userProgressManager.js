// utils/userProgressManager.js
const STORAGE_KEY = 'readerProgress';

const getUserProgress = () => {
  if (typeof window === 'undefined') return { users: [] };
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : { users: [] };
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return { users: [] };
  }
};

const saveUserProgress = (progressData) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

const generateUserId = () => `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// توابع کمکی برای مدیریت کاربران
export const addUser = (name) => {
  const progress = getUserProgress();
  const newUser = {
    id: generateUserId(),
    name: name,
    progress: {
      lastBookId: null,
      lastChapterId: null,
      lastPageNumber: null,
      completedBooks: []
    }
  };
  progress.users.push(newUser);
  saveUserProgress(progress);
  return newUser;
};

export const updateUserProgress = (userId, bookId, chapterId, pageNumber) => {
  const progress = getUserProgress();
  const userIndex = progress.users.findIndex(u => u.id === userId);
  if (userIndex > -1) {
    progress.users[userIndex].progress = {
      lastBookId: bookId,
      lastChapterId: chapterId,
      lastPageNumber: pageNumber,
      // completedBooks باید جداگانه مدیریت شود
    };
    saveUserProgress(progress);
    return true;
  }
  return false;
};

export const markBookAsCompleted = (userId, bookId) => {
    const progress = getUserProgress();
    const userIndex = progress.findIndex(u => u.id === userId);
    if (userIndex > -1) {
        // اطمینان از اینکه کتاب قبلاً کامل نشده و جزو تکمیل شده‌ها اضافه شود
        if (!progress.users[userIndex].progress.completedBooks.includes(bookId)) {
            progress.users[userIndex].progress.completedBooks.push(bookId);
            // شاید بخواهیم lastBookId را هم پاک کنیم یا به null برگردانیم
            // progress.users[userIndex].progress.lastBookId = null;
            saveUserProgress(progress);
            return true;
        }
    }
    return false;
}

export const deleteUser = (userId) => {
  const progress = getUserProgress();
  const updatedUsers = progress.users.filter(u => u.id !== userId);
  progress.users = updatedUsers;
  saveUserProgress(progress);
  return true;
};

export { getUserProgress };
