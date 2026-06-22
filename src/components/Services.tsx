import CardBox from "./CardBox";


const Services = () => {
    const CARD_LIST = [
        {
            title: "Protection & Security",
            description: "Protection and security ensure safety by preventing unauthorized access, threats, and data breaches. They maintain privacy, integrity, and trust across systems, creating a secure environment for individuals and organizations alike.",
            url: "./process1.png",
            hover: true,
            hoverClass: "hover:bg-red-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Licensed Exchange",
            description: "A licensed exchange is a government-approved platform for trading financial assets, ensuring regulatory compliance, transparency, and investor protection while enabling secure transactions in stocks, commodities, or digital currencies.",
            url: "./process2.png",
            hover: true,
            hoverClass: "hover:bg-gray-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Recurring Buys",
            description: "Recurring buys are automatic, scheduled purchases of assets—like stocks or cryptocurrencies—set at regular intervals. This strategy helps build investments over time and reduces the impact of market volatility.",
            url: "./process3.png",
            hover: true,
            hoverClass: "hover:bg-green-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Unlimited Free Transfers",
            description: "Unlimited free transfers allow users to move funds between accounts or platforms without incurring fees, offering flexibility, cost savings, and convenience, especially for frequent transactions or portfolio rebalancing.",
            url: "./process2.png",
            hover: true,
            hoverClass: "hover:bg-blue-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Multi Currency Accounts",
            description: "Multi-currency accounts allow users to hold, send, and receive money in multiple currencies within a single account. They simplify international transactions, reduce exchange fees, and support global financial management.",
            url: "./process3.png",
            hover: true,
            hoverClass: "hover:bg-purple-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Blockchain Smart Contracts",
            description: "Blockchain smart contracts are self-executing digital agreements with terms directly written into code. They automatically trigger actions when predefined conditions are met, ensuring transparency, security, and trust without intermediaries.",
            url: "./process4.png",
            hover: true,
            hoverClass: "hover:bg-yellow-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
    ];
    return (
        <>
            <section className="bg-white dark:bg-gray-900 px-4 py-4 lg:py-6">
            <div className="grid md:grid-cols-3 gap-4 px-1">
                {CARD_LIST.map((card, index) => (
                    <CardBox key={index} title={card.title} description={card.description} url={card.url} hover={card.hover} hoverClass={card.hoverClass} />
                ))}
                </div>
            </section>
        </>
    );
};  

export default Services;