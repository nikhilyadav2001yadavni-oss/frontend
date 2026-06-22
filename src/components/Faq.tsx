import { Accordion, AccordionContent, AccordionPanel, AccordionTitle } from "flowbite-react";

const Faq = () => {
    const APP_NAME = import.meta.env.VITE_APP_NAME;
    const FAQ_LIST = [
        {
            question: "What is {APP_NAME}?",
            answer: "{APP_NAME} is a secure and user-friendly platform for buying, selling, and managing cryptocurrencies, offering features like recurring buys, multi-currency accounts, and instant verification.",
        },
        {
            question: "Is {APP_NAME} safe to use?",
            answer: "Yes, {APP_NAME} uses advanced security measures, including encryption, two-factor authentication, and blockchain smart contracts, to keep your assets and data protected.",
        },
        {
            question: "How long does account verification take?",
            answer: "Account verification is instant in most cases, thanks to {APP_NAME}’s automated and secure verification process.",
        },
    ];

    const replaceAppName = (text:string) => text.replace(/{APP_NAME}/g, APP_NAME);

    return (
        <section className="bg-white dark:bg-gray-900 px-4 py-8">
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none dark:text-white md:text-5xl lg:text-6xl text-center">
                Frequently Q/A
            </h1>
            <div className="py-4 max-w-3xl px-1 mx-auto lg:py-6">
                <Accordion collapseAll>
                    {FAQ_LIST.map((faq, index) => (
                        <AccordionPanel key={index}>
                            <AccordionTitle>{replaceAppName(faq.question)}</AccordionTitle>
                            <AccordionContent className="bg-gray-100 dark:bg-gray-800">
                                <p className="mb-2 text-gray-500 dark:text-gray-400">
                                    {replaceAppName(faq.answer)}
                                </p>
                            </AccordionContent>
                        </AccordionPanel>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

export default Faq;
