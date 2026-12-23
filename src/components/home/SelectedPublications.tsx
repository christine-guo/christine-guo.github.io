'use client';

import { motion } from 'framer-motion';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import FormattedBibTeXText from '@/components/publications/FormattedBibTeXText';
import AwardMedalIcon from '@/components/ui/AwardMedalIcon';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
}

export default function SelectedPublications({ publications, title }: SelectedPublicationsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.selectedPublications;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className="mb-4 flex items-center justify-between border-b-2 border-neutral-400 pb-3 dark:border-neutral-500">
                <h2 className="text-2xl font-serif font-bold text-primary">{resolvedTitle}</h2>
            </div>
            <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
                {publications.map((pub, index) => (
                    <motion.div
                        key={pub.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 * index }}
                        className="py-6 first:pt-5 last:pb-0"
                    >
                        <h3 className="font-semibold text-primary mb-2 leading-tight">
                            {pub.url ? (
                                <a
                                    href={pub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-dotted underline-offset-4"
                                >
                                    <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                                </a>
                            ) : (
                                <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                            )}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-1">
                            {pub.authors.map((author, idx) => (
                                <span key={idx}>
                                    <span className={author.isHighlighted ? 'font-bold' : ''}>
                                        {author.name}
                                    </span>
                                    {author.isCoAuthor && (
                                        <sup>*</sup>
                                    )}
                                    {author.isCorresponding && (
                                        <sup className="ml-0">†</sup>
                                    )}
                                    {idx < pub.authors.length - 1 && ', '}
                                </span>
                            ))}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">
                            {pub.type === 'preprint' ? (
                                <em>{pub.journal || pub.conference}</em>
                            ) : (
                                pub.journal || pub.conference
                            )}{' '}
                            {pub.year}
                        </p>
                        {pub.awards?.map((award) => (
                            <div
                                key={award}
                                className="mb-2 flex items-center gap-1.5 text-sm font-bold text-neutral-600 dark:text-neutral-500"
                            >
                                <AwardMedalIcon className="h-5 w-5 shrink-0" />
                                <span>{award}</span>
                            </div>
                        ))}
                        {pub.description && (
                            <p className="text-sm text-neutral-500 dark:text-neutral-500 line-clamp-2">
                                {pub.description}
                            </p>
                        )}
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}
