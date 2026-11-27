import { createContext, useState, useEffect } from 'react';

export const MyContext = createContext();

export const TRACKS_DATA = [
    {
        id: 'ai-legal-innovation',
        title: 'AI & Legal Innovation',
        shortDesc: 'Build AI-powered legal solutions.',
        fullDesc:
            'Explore how generative AI and intelligent automation can transform legal services through AI-powered legal assistants, automated contract analysis, case research, and document processing.',
        duration: '3 Intensive Days · Practical AI Labs',
        level: 'Beginner to Intermediate',
        image:
            'https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1000&q=80',
        highlights: [
            'Building AI-powered legal assistants and chatbots',
            'Automated contract review & legal document analysis',
            'Generative AI for legal research and case summarization',
        ],
    },
    {
        id: 'ai-law-governance',
        title: 'AI Law & Governance',
        shortDesc: 'Understand the legal side of AI.',
        fullDesc:
            'Discover the legal frameworks governing artificial intelligence, including the EU AI Act, data protection, intellectual property, AI liability, and responsible deployment of intelligent systems.',
        duration: '3 Intensive Days · Legal Workshops',
        level: 'All Levels Welcome',
        image:
            'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80',
        highlights: [
            'EU AI Act, GDPR & international AI regulations',
            'AI liability, intellectual property & legal accountability',
            'Algorithmic transparency, fairness & human oversight',
        ],
    },
    {
        id: 'data-ai',
        title: 'Data & AI',
        shortDesc: 'Explore intelligent systems.',
        fullDesc:
            'Bridge artificial intelligence, EU AI Act regulations, legal document analysis, algorithmic fairness, and ethical governance.',
        duration: '3 Intensive Days · Applied Research',
        level: 'Intermediate',
        image:
            'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
        highlights: [
            'AI governance, justice & European regulatory frameworks',
            'Legal NLP pipelines & transparent model auditing',
            'Ethics, bias mitigation & accountable automation',
        ],
    },
];

export function MyProvider({ children }) {

    const [registration, setRegistration] = useState(() => {
        try {
            const saved = localStorage.getItem('ailaw_registration');
            return saved
                ? JSON.parse(saved)
                : {
                    fullName: '',
                    email: '',
                    phone: '',
                    track: 'Web Development',
                    confirmed: false,
                    referenceCode: '',
                };
        } catch {
            return {
                fullName: '',
                email: '',
                phone: '',
                track: 'Web Development',
                confirmed: false,
                referenceCode: '',
            };
        }
    });
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('ailaw_user');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });
    useEffect(() => {
        localStorage.setItem('ailaw_registration', JSON.stringify(registration));
    }, [registration]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('ailaw_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('ailaw_user');
        }
    }, [user]);

    return (
        <MyContext.Provider
            value={{
                user,
                registration,
                setRegistration,
            }}
        >
            {children}
        </MyContext.Provider>
    );
}
