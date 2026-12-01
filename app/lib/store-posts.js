const STORAGE_KEY = 'blog_posts';

const defaultPosts = [
  { id: '1', content: 'This is a default blog post' },
  { id: '2', content: 'Feel free to edit or delete this post.' }
];

let cachedPosts;
const listeners = new Set();

export const getPosts = () => {
  if (cachedPosts === undefined) {
    const saved = localStorage.getItem(STORAGE_KEY);
    cachedPosts = saved ? JSON.parse(saved) : defaultPosts;
  }

  return cachedPosts;
};

export const getServerPosts = () => defaultPosts;

const savePosts = (posts) => {
  cachedPosts = posts;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  listeners.forEach((listener) => listener());
};

export const subscribeToPosts = (listener) => {
  listeners.add(listener);

  const handleStorage = (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;

    cachedPosts = undefined;
    listeners.forEach((subscriber) => subscriber());
  };
  window.addEventListener('storage', handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
};

export const createPost = (content) => {
  const newPost = { id: crypto.randomUUID(), content: content.trim() };
  const updatedPosts = [newPost, ...getPosts()];
  savePosts(updatedPosts);
  return updatedPosts;
};

export const deletePost = (id) => {
  const updatedPosts = getPosts().filter((post) => post.id !== id);
  savePosts(updatedPosts);
  return updatedPosts; 
};
