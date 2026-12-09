export type FaqEntry = {
  question: string;
  answer: string;
  sourceUrl: string;
  keywords: string[];
};

export const HOTLINE = "024 3927 5568";

export const faq: FaqEntry[] = [
  {
    question: "What are the opening hours?",
    answer: "We are open **24/7**, every day of the week.",
    sourceUrl: "https://maps.app.goo.gl/ZgjJELKmwhyMfD736",
    keywords: ["hours", "open", "time", "giờ", "mở cửa", "đóng cửa"],
  },
  {
    question: "How can I contact customer support?",
    answer: "You can reach our customer support team at any time by calling the hotline **024 3927 5568** or sending an email to **info@hongngochospital.vn** or fill in the form on our website if you require consultation.",
    sourceUrl: "https://hongngochospital.vn/vi/lien-he",
    keywords: ["contact", "support", "hotline", "email", "liên hệ", "phone", "number", "số điện thoại"],
  },
  {
    question: "What is your address?",
    answer: "Our hospital is located at **8 Đ. Châu Văn Liêm, Phường Từ Liêm, Hà Nội**.",
    sourceUrl: "https://hongngochospital.vn/vi/lien-he",
    keywords: ["address", "location", "branch", "địa chỉ", "vị trí"],
  },
  {
    question: "What services do you offer?",
    answer: "We offer a wide range of medical services including general practice, specialist consultations, diagnostic tests, and emergency care.",
    sourceUrl: "https://hongngochospital.vn/vi/dich-vu",
    keywords: ["services", "medical", "healthcare", "dịch vụ", "y tế","phẫu thuật","chuyên khoa","khám bệnh"],
  },
  {
    question: "who are your insurance partners?",
    answer: "We partner with a variety of insurance providers to ensure our patients have access to the care they need. For a full list of our insurance partners, please visit our website.",
    sourceUrl: "https://hongngochospital.vn/vi/cac-don-vi-bao-hiem-duoc-bao-lanh-vien-phi-tai-he-thong-y-te-hong-ngoc",
    keywords: ["insurance", "partners", "bảo hiểm", "đối tác"],
  }
];