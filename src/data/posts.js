const avatar = id => `https://i.pravatar.cc/120?img=${id}`;

export const initialPosts = [
  { id: 1, author: "Nguyễn Minh Anh", avatarUrl: avatar(47), time: "08:30", topic: "React", content: "Hôm nay bắt đầu học React!", likes: 4, liked: false, pinned: false, comments: [{ id: "c1", author: "Trần Quốc Bảo", text: "Chúc bạn học tốt nhé!", time: "08:45" }] },
  { id: 2, author: "Trần Quốc Bảo", avatarUrl: avatar(12), time: "09:15", topic: "JavaScript", content: "Mình vừa tạo Component đầu tiên.", likes: 7, liked: false, pinned: false, comments: [] },
  { id: 3, author: "Lê Hoài Nam", time: "10:00", topic: "React", content: "Props giúp tái sử dụng giao diện.", likes: 2, liked: false, pinned: false, comments: [] },
  { id: 4, author: "Phạm Thu Hà", avatarUrl: avatar(44), time: "11:20", topic: "UI/UX", content: "State thay đổi, giao diện cập nhật.", likes: 9, liked: false, pinned: false, comments: [], imageUrl: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1000" },
  { id: 5, author: "Võ Gia Huy", time: "13:45", topic: "Chia sẻ học tập", content: "Cùng xây dựng Letters Social Mini!", likes: 3, liked: false, pinned: false, comments: [] },
  { id: 6, author: "Nguyễn Thị Lan", avatarUrl: avatar(32), time: "14:30", topic: "React", content: "React Hooks thật tuyệt vời.", likes: 5, liked: false, pinned: false, comments: [], imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000" },
  { id: 7, author: "Trần Văn Dũng", time: "15:10", topic: "JavaScript", content: "useEffect giúp quản lý side effects.", likes: 6, liked: false, pinned: false, comments: [] },
  { id: 8, author: "Lê Thị Hồng", avatarUrl: avatar(5), time: "16:00", topic: "Chia sẻ học tập", content: "Mình vừa học về Context API.", likes: 4, liked: false, pinned: false, comments: [] },
  { id: 9, author: "Phạm Minh Tuấn", time: "17:25", topic: "React", content: "React Router giúp điều hướng trang.", likes: 8, liked: false, pinned: false, comments: [] },
  { id: 10, author: "Nguyễn Văn Long", avatarUrl: avatar(13), time: "18:40", topic: "Chia sẻ học tập", content: "Cùng nhau phát triển ứng dụng!", likes: 10, liked: false, pinned: false, comments: [] },
  { id: 11, author: "Lê Minh Quân", time: "19:15", topic: "UI/UX", content: "Mình vừa học về cách tạo Social Media đơn giản.", likes: 5, liked: false, pinned: false, comments: [] },
];
