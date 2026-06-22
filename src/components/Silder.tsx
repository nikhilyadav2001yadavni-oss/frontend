
"use client";

import { Carousel } from "flowbite-react";
import { LuStar } from "react-icons/lu";


const Silder = () => {
    const REVIEW_LIST = [
        {
            name: "Devid Alexon",
            image: "./testi1.png",
            description: "Authoritatively aggregate diverse ideas without backward-compatible growth strategies. Efficiently cultivator harness 24/7 interfaces via interdependent experiences. Dynamically repurpose bricks-and-clicks -critical sells content before market-driven deliverables testing procedures via value-added core competencies. done at the monotonectally visualize impactful.",
            rating: 4,
        },
        {
            name: "Devid Alexon",
            image: "./testi1.png",
            description: "Authoritatively aggregate diverse ideas without backward-compatible growth strategies. Efficiently cultivator harness 24/7 interfaces via interdependent experiences. Dynamically repurpose bricks-and-clicks -critical sells content before market-driven deliverables testing procedures via value-added core competencies. done at the monotonectally visualize impactful.",
            rating: 4,
        },
        {
            name: "John Doe",
            image: "./testi1.png",
            description: "Authoritatively aggregate diverse ideas without backward-compatible growth strategies. Efficiently cultivator harness 24/7 interfaces via interdependent experiences. Dynamically repurpose bricks-and-clicks -critical sells content before market-driven deliverables testing procedures via value-added core competencies. done at the monotonectally visualize impactful.",
            rating: 3,
        },
        {
            name: "John Doe",
            image: "./testi1.png",
            description: "Authoritatively aggregate diverse ideas without backward-compatible growth strategies. Efficiently cultivator harness 24/7 interfaces via interdependent experiences. Dynamically repurpose bricks-and-clicks -critical sells content before market-driven deliverables testing procedures via value-added core competencies. done at the monotonectally visualize impactful.",
            rating: 3,
        },
    ];
    return (
        <section className="bg-white dark:bg-gray-900 px-4">
            <div className="py-4 px-1 mx-auto lg:py-6">
                <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 md:p-12">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="">
                            <h5 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-4">Cryptobit Clients Testimonials
                            </h5>
                            <p className="text-gray-500 dark:text-gray-400">
                                Cryptobit clients have shared overwhelmingly positive experiences, highlighting the platform’s reliability, security, and ease of use. Many users appreciate the seamless interface, which makes buying, selling, and managing digital assets simple—even for beginners. Fast transaction speeds, instant verification, and responsive customer support are frequently praised, creating a hassle-free trading environment. Advanced security features give users peace of mind, while tools like recurring buys and multi-currency accounts add flexibility and control. Whether seasoned investors or first-time traders, Cryptobit clients value the platform’s user-centric approach and consistent performance, making it a trusted choice in the crypto space.
                            </p>
                        </div>
                        <div className="h-100 sm:h-100 xl:h-80 2xl:h-96">
                            <Carousel >
                                {REVIEW_LIST.map((review, index) => (
                                    <div key={index} className="flex h-full items-center justify-center">
                                        <div className="px-16 py-8 h-full">
                                            <div className="flex">
                                                <div className="size-24">
                                                    <img src={review.image} className="" />
                                                </div>
                                                <div>
                                                    <h5 className="text-base font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                                                        {review.name}
                                                    </h5>
                                                    <div className="inline-flex items-center">
                                                        {[...Array(review.rating)].map((_, i) => (
                                                            <LuStar key={i} size={16} className="text-yellow-400" fill="currentColor" />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-500 dark:text-gray-400">
                                                {review.description}
                                            </p>
                                            <h5 className="text-base font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                                                Rating: {review.rating}/5
                                            </h5>
                                        </div>
                                    </div>
                                ))}
                            </Carousel>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Silder;