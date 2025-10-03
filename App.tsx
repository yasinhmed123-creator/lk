
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User, Listing, Conversation, Message } from './types';
import { UI_TEXTS, CITIES, CATEGORIES, MOCK_LISTINGS, MOCK_USERS, MOCK_CONVERSATIONS, ICONS } from './constants';

type Page = 'home' | 'listingDetail' | 'addListing' | 'editListing' | 'chat' | 'inbox' | 'login';

// --- HELPER COMPONENTS (defined outside main component to prevent re-creation) ---

interface HeaderProps {
    setCurrentPage: (page: Page) => void;
    currentUser: User | null;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentPage, currentUser, onLogout }) => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <h1 onClick={() => setCurrentPage('home')} className="text-2xl font-bold text-teal-600 cursor-pointer">{UI_TEXTS.appName}</h1>
                <div className="flex items-center space-i-4">
                    {currentUser ? (
                        <>
                            <button onClick={() => setCurrentPage('addListing')} className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                                {ICONS.plus}
                                <span>{UI_TEXTS.addNewAd}</span>
                            </button>
                             <button onClick={() => setCurrentPage('inbox')} className="text-gray-600 hover:text-teal-600">
                                {ICONS.inbox}
                            </button>
                            <div className="relative group">
                                <button className="flex items-center gap-2 text-gray-700">
                                    <img src={currentUser.profilePhotoUrl} alt="profile" className="w-8 h-8 rounded-full object-cover" />
                                    <span>{currentUser.name}</span>
                                </button>
                                <div className="absolute start-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity invisible group-hover:visible">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{UI_TEXTS.profile}</a>
                                    <a href="#" onClick={onLogout} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{UI_TEXTS.logout}</a>
                                </div>
                            </div>
                        </>
                    ) : (
                        <button onClick={() => setCurrentPage('login')} className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                            {UI_TEXTS.login}
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
};

interface ListingCardProps {
    listing: Listing;
    onView: (id: string) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onView }) => {
    const seller = MOCK_USERS.find(u => u.id === listing.sellerId);
    return (
        <div onClick={() => onView(listing.id)} className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-transform duration-300">
            <img src={listing.imageUrl} alt={listing.title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 truncate">{listing.title}</h3>
                <p className="text-teal-600 font-semibold text-xl my-2">{listing.price.toLocaleString()} {UI_TEXTS.sar}</p>
                <div className="flex justify-between items-center text-sm text-gray-500 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-1.5">
                        {ICONS.location}
                        <span>{listing.city}</span>
                    </div>
                    {seller && (
                         <div className="flex items-center gap-2">
                             <span>{seller.name}</span>
                            <img src={seller.profilePhotoUrl} alt={seller.name} className="w-6 h-6 rounded-full object-cover"/>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- PAGE COMPONENTS ---

const LoginPage: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin(MOCK_USERS[1]); // Simulate logging in as 'Rana'
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-center text-gray-900">{UI_TEXTS.login}</h2>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input id="email-address" name="email" type="email" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm" placeholder={UI_TEXTS.email} defaultValue="rana@example.com"/>
                        </div>
                        <div>
                            <input id="password" name="password" type="password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-teal-500 focus:border-teal-500 focus:z-10 sm:text-sm" placeholder={UI_TEXTS.password} defaultValue="password"/>
                        </div>
                    </div>
                    <button type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
                        {UI_TEXTS.login}
                    </button>
                </form>
            </div>
        </div>
    );
};

const HomePage: React.FC<{ listings: Listing[]; onViewListing: (id: string) => void; onFilterChange: (filters: any) => void }> = ({ listings, onViewListing, onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({ city: '', category: '', minPrice: '', maxPrice: '' });

    const handleFilterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onFilterChange({ ...filters, searchTerm });
    };
    
    const handleReset = () => {
        setSearchTerm('');
        setFilters({ city: '', category: '', minPrice: '', maxPrice: '' });
        onFilterChange({ searchTerm: '', city: '', category: '', minPrice: '', maxPrice: '' });
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <aside className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg h-fit">
                    <h3 className="text-xl font-bold mb-4">{UI_TEXTS.filters}</h3>
                    <form onSubmit={handleFilterSubmit}>
                        <div className="mb-4">
                           <input
                                type="text"
                                placeholder={UI_TEXTS.searchPlaceholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{UI_TEXTS.city}</label>
                            <select value={filters.city} onChange={e => setFilters({...filters, city: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="">الكل</option>
                                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{UI_TEXTS.category}</label>
                            <select value={filters.category} onChange={e => setFilters({...filters, category: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="">الكل</option>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="mb-6">
                             <label className="block text-sm font-medium text-gray-700 mb-1">{UI_TEXTS.priceRange}</label>
                             <div className="flex gap-2">
                                <input type="number" placeholder="الأدنى" value={filters.minPrice} onChange={e => setFilters({...filters, minPrice: e.target.value})} className="w-1/2 p-2 border border-gray-300 rounded-md"/>
                                <input type="number" placeholder="الأعلى" value={filters.maxPrice} onChange={e => setFilters({...filters, maxPrice: e.target.value})} className="w-1/2 p-2 border border-gray-300 rounded-md"/>
                             </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <button type="submit" className="w-full bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600 transition-colors">{UI_TEXTS.applyFilters}</button>
                            <button type="button" onClick={handleReset} className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors">{UI_TEXTS.resetFilters}</button>
                        </div>
                    </form>
                </aside>
                {/* Listings Grid */}
                <main className="md:col-span-3">
                     <h2 className="text-2xl font-bold mb-6 text-gray-800">{UI_TEXTS.allAds}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {listings.map(listing => <ListingCard key={listing.id} listing={listing} onView={onViewListing} />)}
                    </div>
                </main>
            </div>
        </div>
    );
};

const ListingDetailPage: React.FC<{ listing: Listing; onBack: () => void; onChat: (sellerId: string, listingId: string) => void; }> = ({ listing, onBack, onChat }) => {
    const seller = MOCK_USERS.find(u => u.id === listing.sellerId);

    return (
        <div className="container mx-auto px-4 py-8">
            <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-teal-600 mb-6">
                {ICONS.back}
                <span>{UI_TEXTS.backToListings}</span>
            </button>
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <img src={listing.imageUrl} alt={listing.title} className="w-full h-96 object-cover"/>
                    <div className="p-8 flex flex-col">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title}</h1>
                        <p className="text-3xl font-bold text-teal-600 mb-4">{listing.price.toLocaleString()} {UI_TEXTS.sar}</p>
                        
                        <div className="flex items-center gap-4 text-gray-600 mb-6">
                            <span className="flex items-center gap-1.5">{ICONS.tag} {listing.category}</span>
                            <span className="flex items-center gap-1.5">{ICONS.location} {listing.city}</span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">{UI_TEXTS.description}</h3>
                        <p className="text-gray-700 leading-relaxed flex-grow">{listing.description}</p>
                        
                        {seller && (
                             <div className="mt-8 pt-4 border-t">
                                <p className="text-sm text-gray-500 mb-2">{UI_TEXTS.postedBy}</p>
                                <div className="flex items-center gap-4">
                                    <img src={seller.profilePhotoUrl} alt={seller.name} className="w-14 h-14 rounded-full object-cover"/>
                                    <div>
                                        <p className="font-bold text-lg">{seller.name}</p>
                                        <p className="text-gray-600">{seller.city}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        <button onClick={() => onChat(listing.sellerId, listing.id)} className="w-full mt-8 bg-teal-500 text-white py-3 text-lg font-bold rounded-lg hover:bg-teal-600 transition-colors">
                            {UI_TEXTS.messageSeller}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChatPage: React.FC<{ conversation: Conversation; currentUser: User; onBack: () => void; onSendMessage: (conversationId: string, text: string) => void }> = ({ conversation, currentUser, onBack, onSendMessage }) => {
    const [newMessage, setNewMessage] = useState('');
    const listing = MOCK_LISTINGS.find(l => l.id === conversation.listingId);
    
    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            onSendMessage(conversation.id, newMessage);
            setNewMessage('');
        }
    };

    return (
        <div className="container mx-auto p-4 h-[calc(100vh-150px)] flex flex-col">
             <div className="flex items-center border-b pb-3 mb-4">
                <button onClick={onBack} className="text-gray-600 hover:text-teal-600 me-4">
                    {ICONS.back}
                </button>
                {listing && (
                    <div className="flex items-center gap-3">
                        <img src={listing.imageUrl} alt={listing.title} className="w-12 h-12 rounded-md object-cover"/>
                        <div>
                            <p className="font-bold">{listing.title}</p>
                            <p className="text-sm text-gray-500">{listing.price.toLocaleString()} {UI_TEXTS.sar}</p>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex-grow bg-gray-50 p-4 rounded-lg overflow-y-auto flex flex-col gap-4">
                {conversation.messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.senderId === currentUser.id ? 'bg-teal-500 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none shadow'}`}>
                            <p>{msg.text}</p>
                            <p className="text-xs opacity-70 mt-1 text-right">{new Date(msg.timestamp).toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                    </div>
                ))}
                 {conversation.messages.length === 0 && <p className="text-center text-gray-500">{UI_TEXTS.noMessages}</p>}
            </div>
            <form onSubmit={handleSend} className="mt-4 flex gap-3">
                <input 
                    type="text" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={UI_TEXTS.writeYourMessage} 
                    className="flex-grow p-3 border border-gray-300 rounded-full focus:ring-teal-500 focus:border-teal-500"
                />
                <button type="submit" className="bg-teal-500 text-white px-6 rounded-full font-semibold hover:bg-teal-600 transition-colors">{UI_TEXTS.send}</button>
            </form>
        </div>
    )
};


// --- MAIN APP COMPONENT ---

function App() {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
    const [filteredListings, setFilteredListings] = useState<Listing[]>(MOCK_LISTINGS);
    const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    
    useEffect(() => {
        // Sort listings by date on initial load
        const sorted = [...listings].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        setListings(sorted);
        setFilteredListings(sorted);
    }, []);

    const handleLogin = useCallback((user: User) => {
        setCurrentUser(user);
        setCurrentPage('home');
    }, []);

    const handleLogout = useCallback(() => {
        setCurrentUser(null);
        setCurrentPage('home');
    }, []);

    const handleViewListing = useCallback((id: string) => {
        setSelectedListingId(id);
        setCurrentPage('listingDetail');
    }, []);
    
    const handleFilterChange = useCallback((filters: { searchTerm: string; city: string; category: string; minPrice: string; maxPrice: string }) => {
        let result = [...listings];
        if (filters.searchTerm) {
            result = result.filter(l => l.title.includes(filters.searchTerm) || l.description.includes(filters.searchTerm));
        }
        if (filters.city) {
            result = result.filter(l => l.city === filters.city);
        }
        if (filters.category) {
            result = result.filter(l => l.category === filters.category);
        }
        if (filters.minPrice) {
            result = result.filter(l => l.price >= parseInt(filters.minPrice, 10));
        }
        if (filters.maxPrice) {
            result = result.filter(l => l.price <= parseInt(filters.maxPrice, 10));
        }
        setFilteredListings(result);
    }, [listings]);

    const handleStartChat = useCallback((sellerId: string, listingId: string) => {
        if (!currentUser) {
            setCurrentPage('login');
            return;
        }
        const existingConvo = conversations.find(c => c.listingId === listingId && c.buyerId === currentUser.id);
        if (existingConvo) {
            setActiveConversationId(existingConvo.id);
        } else {
            const newConvo: Conversation = {
                id: `convo${conversations.length + 1}`,
                listingId,
                buyerId: currentUser.id,
                sellerId,
                messages: []
            };
            setConversations(prev => [...prev, newConvo]);
            setActiveConversationId(newConvo.id);
        }
        setCurrentPage('chat');
    }, [currentUser, conversations]);
    
    const handleSendMessage = useCallback((conversationId: string, text: string) => {
        if (!currentUser) return;
        const newMessage: Message = {
            id: `msg${Date.now()}`,
            text,
            senderId: currentUser.id,
            timestamp: new Date(),
        };
        setConversations(prev => prev.map(convo => {
            if (convo.id === conversationId) {
                return { ...convo, messages: [...convo.messages, newMessage] };
            }
            return convo;
        }));
    }, [currentUser]);


    const renderPage = () => {
        if (!currentUser && currentPage !== 'home' && currentPage !== 'listingDetail') {
            return <LoginPage onLogin={handleLogin} />;
        }

        switch (currentPage) {
            case 'listingDetail':
                const listing = listings.find(l => l.id === selectedListingId);
                if (listing) {
                    return <ListingDetailPage listing={listing} onBack={() => setCurrentPage('home')} onChat={handleStartChat} />;
                }
                return <HomePage listings={filteredListings} onViewListing={handleViewListing} onFilterChange={handleFilterChange} />;
            case 'chat':
                 const conversation = conversations.find(c => c.id === activeConversationId);
                 if(conversation && currentUser) {
                     return <ChatPage conversation={conversation} currentUser={currentUser} onBack={() => setCurrentPage('listingDetail')} onSendMessage={handleSendMessage} />
                 }
                return <HomePage listings={filteredListings} onViewListing={handleViewListing} onFilterChange={handleFilterChange} />;
            case 'login':
                return <LoginPage onLogin={handleLogin} />;
            case 'home':
            default:
                return <HomePage listings={filteredListings} onViewListing={handleViewListing} onFilterChange={handleFilterChange} />;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header setCurrentPage={setCurrentPage} currentUser={currentUser} onLogout={handleLogout} />
            <main>{renderPage()}</main>
        </div>
    );
}

export default App;
