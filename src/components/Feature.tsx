import CardBox from "./CardBox";


const Feature = () => {
    const APP_NAME = import.meta.env.VITE_APP_NAME;
    return (
        <>
            <section className="bg-white dark:bg-gray-900 px-4">
                <div className="py-4 px-1 mx-auto lg:py-6">
                    <div
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="h-50 md:h-100">
                                <img src="./about-us.png" className="h-50 md:h-100" />
                            </div>
                            <div className="">
                                <h2 className="text-gray-900 dark:text-white text-3xl font-extrabold mb-2">
                                    Take Your First Steps to Becoming a Bitcoiner Today!
                                </h2>
                                <p className="text-base font-normal text-gray-500 dark:text-gray-400 mb-2">
                                    At {APP_NAME}, we specialize in providing fast, secure, and reliable {APP_NAME} services for cryptocurrency transactions. Our mission is to ensure that your digital assets are verified and authenticated in real-time, allowing for safe and seamless trading.
                                </p>
                                <p className="text-base font-normal text-gray-500 dark:text-gray-400 mb-4">
                                    With cutting-edge technology and a team of experts, we prioritize your security, speed, and trust, helping you stay ahead in the rapidly evolving world of crypto.
                                </p>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <CardBox title="Instant Verification" description="Fast, secure, seamless, automated, reliable." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process1.png" />
                                    <CardBox title="Advanced Security" description="Robust, encrypted, proactive, fortified, sophisticated." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process2.png" />
                                    <CardBox title="User-Centric Service" description="Helpful, easy, friendly, responsive, supportive." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process3.png" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Feature;