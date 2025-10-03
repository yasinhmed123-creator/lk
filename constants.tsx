
import { User, Listing, Conversation } from './types';

export const UI_TEXTS = {
  appName: "سوق سوريا",
  login: "تسجيل الدخول",
  signup: "إنشاء حساب",
  logout: "تسجيل الخروج",
  allAds: "كل الإعلانات",
  searchPlaceholder: "ابحث عن أي شيء...",
  filters: "الفلاتر",
  city: "المدينة",
  category: "التصنيف",
  priceRange: "نطاق السعر",
  applyFilters: "تطبيق",
  resetFilters: "إعادة تعيين",
  sar: "ل.س",
  messageSeller: "راسل البائع",
  description: "الوصف",
  location: "الموقع",
  postedBy: "أعلن بواسطة",
  addNewAd: "أضف إعلان جديد",
  myAds: "إعلاناتي",
  inbox: "صندوق الوارد",
  adTitle: "عنوان الإعلان",
  adDescription: "وصف الإعلان",
  adPrice: "السعر",
  adCategory: "التصنيف",
  adCity: "المدينة",
  adImage: "صورة المنتج",
  submitAd: "نشر الإعلان",
  editAd: "تعديل الإعلان",
  deleteAd: "حذف الإعلان",
  confirmDelete: "هل أنت متأكد من رغبتك في حذف هذا الإعلان؟",
  cancel: "إلغاء",
  confirm: "تأكيد",
  noMessages: "لا توجد رسائل في هذه المحادثة بعد.",
  writeYourMessage: "اكتب رسالتك...",
  send: "إرسال",
  backToListings: "العودة إلى الإعلانات",
  profile: "الملف الشخصي",
  email: "البريد الإلكتروني",
  password: "كلمة المرور",
  name: "الاسم",
};

export const CITIES = ["دمشق", "حلب", "حمص", "اللاذقية", "حماة", "طرطوس"];
export const CATEGORIES = ["إلكترونيات", "أثاث", "سيارات", "عقارات", "ملابس", "أخرى"];

export const MOCK_USERS: User[] = [
  { id: 'user1', name: 'أحمد', city: 'دمشق', profilePhotoUrl: 'https://picsum.photos/seed/user1/100/100' },
  { id: 'user2', name: 'رنا', city: 'حلب', profilePhotoUrl: 'https://picsum.photos/seed/user2/100/100' },
  { id: 'user3', name: 'خالد', city: 'حمص', profilePhotoUrl: 'https://picsum.photos/seed/user3/100/100' },
];

export const MOCK_LISTINGS: Listing[] = [
  { id: 'listing1', title: 'آيفون 11 للبيع', description: 'مستعمل بحالة ممتازة، سعة 128 جيجا، اللون أسود.', price: 1500000, category: 'إلكترونيات', city: 'دمشق', imageUrl: 'https://picsum.photos/seed/iphone11/600/400', sellerId: 'user1', createdAt: new Date('2024-07-20T10:00:00Z') },
  { id: 'listing2', title: 'كنبة زاوية حديثة', description: 'كنبة مريحة تتسع لخمسة أشخاص، اللون رمادي، قماش عالي الجودة.', price: 850000, category: 'أثاث', city: 'حلب', imageUrl: 'https://picsum.photos/seed/sofa/600/400', sellerId: 'user2', createdAt: new Date('2024-07-19T15:30:00Z') },
  { id: 'listing3', title: 'سيارة كيا ريو 2018', description: 'سيارة بحالة الوكالة، ماشية 50 ألف كم فقط، ناقل حركة أوتوماتيكي.', price: 45000000, category: 'سيارات', city: 'دمشق', imageUrl: 'https://picsum.photos/seed/car/600/400', sellerId: 'user1', createdAt: new Date('2024-07-21T08:00:00Z') },
  { id: 'listing4', title: 'شقة للإيجار في المزة', description: 'شقة غرفتين وصالة، طابق ثاني، إطلالة جميلة، قريبة من الخدمات.', price: 500000, category: 'عقارات', city: 'دمشق', imageUrl: 'https://picsum.photos/seed/apartment/600/400', sellerId: 'user3', createdAt: new Date('2024-07-18T12:00:00Z') },
  { id: 'listing5', title: 'لابتوب ديل للألعاب', description: 'معالج i7، رام 16 جيجا، كرت شاشة RTX 3060، أداء قوي.', price: 4200000, category: 'إلكترونيات', city: 'حمص', imageUrl: 'https://picsum.photos/seed/laptop/600/400', sellerId: 'user3', createdAt: new Date('2024-07-21T11:00:00Z') },
  { id: 'listing6', title: 'جاكيت جلد طبيعي', description: 'جاكيت رجالي، مقاس L، جديد لم يستعمل.', price: 250000, category: 'ملابس', city: 'اللاذقية', imageUrl: 'https://picsum.photos/seed/jacket/600/400', sellerId: 'user2', createdAt: new Date('2024-07-20T18:00:00Z') },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: 'convo1',
        listingId: 'listing1',
        buyerId: 'user2',
        sellerId: 'user1',
        messages: [
            { id: 'msg1', text: 'مرحباً، هل الهاتف لا يزال متوفراً؟', senderId: 'user2', timestamp: new Date() },
            { id: 'msg2', text: 'أهلاً، نعم متوفر.', senderId: 'user1', timestamp: new Date() },
        ]
    }
];

export const ICONS = {
    search: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg>,
    user: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
    plus: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>,
    inbox: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    tag: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A1 1 0 012 10V5a1 1 0 011-1h5a1 1 0 01.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" /></svg>,
    location: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>,
    back: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>,
};
