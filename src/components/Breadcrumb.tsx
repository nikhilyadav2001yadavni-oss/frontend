import { LuChevronRight } from "react-icons/lu";
import { Link } from "react-router";

interface Props {
    title: string;
    url: string;
}
const Breadcrumb = ({ title, url }: Props) => {
    return (
        <section className={`bg-center h-56 bg-no-repeat bg-[url('${url}')] bg-gray-700 bg-blend-multiply`}>
            <div className="flex h-56 items-center justify-center">
                <div>
                    <h1 className="text-white text-3xl mb-3 font-semibold">{title}</h1>
                    <nav className="flex" aria-label="Breadcrumb">
                        <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                            <li className="inline-flex items-center">
                                <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <div className="flex items-center">
                                    <LuChevronRight className="h-5 w-5 text-gray-400" aria-hidden="true" />
                                    <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2 dark:text-gray-400">
                                        {title}
                                    </span>

                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>
        </section>
    );
};

export default Breadcrumb;