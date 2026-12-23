'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { useMessages } from '@/lib/i18n/useMessages';

export interface NewsItem {
    date: string;
    content: string;
}

interface NewsProps {
    items: NewsItem[];
    title?: string;
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatNewsDate(date: string): string {
    const match = date.match(/^(\d{4})-(\d{2})$/);
    if (!match) return date;

    const month = monthNames[Number(match[2]) - 1];
    return month ? `${month} '${match[1].slice(-2)}` : date;
}

export default function News({ items, title }: NewsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.news;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
        >
            <h2 className="mb-4 border-b-2 border-neutral-400 pb-3 text-2xl font-serif font-bold text-primary dark:border-neutral-500">{resolvedTitle}</h2>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="grid grid-cols-[max-content_minmax(0,1fr)] items-start gap-x-4">
                        <span className="mt-1 text-xs text-neutral-500">{formatNewsDate(item.date)}</span>
                        <div className="text-sm text-neutral-700">
                            <ReactMarkdown
                                components={{
                                    p: ({ children }) => <>{children}</>,
                                    a: ({ ...props }) => (
                                        <a
                                            {...props}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-medium underline decoration-dotted underline-offset-4"
                                        />
                                    ),
                                }}
                            >
                                {item.content}
                            </ReactMarkdown>
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}
