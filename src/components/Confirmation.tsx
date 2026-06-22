
"use client";

import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
// import { useState } from "react";
import { LuCircleCheckBig, LuInfo, LuCircleHelp } from "react-icons/lu";

interface Props {
    type: string;
    message: string;
    amout?: string;
    transactionId?: string;
    title?: string;
    show: boolean;
    onHide: () => void;
}
const Confirmation = ({ type, title, message, amout, transactionId, show, onHide }: Props) => {
    // const [openModal, setOpenModal] = useState(true);

    return (
        <>
            <Modal show={show} onClose={onHide} size="md" popup >
                <ModalHeader />
                <ModalBody>
                    <div className="text-center">
                        {(type == "error") ? (
                            <LuInfo className="mx-auto mb-4 h-14 rotate-180 w-14 text-red-500" />
                        ) : (
                            (type == "success") ?
                                <LuCircleCheckBig className="mx-auto mb-4 h-14 w-14 text-green-500" />
                                : (
                                    <LuCircleHelp className="mx-auto mb-4 h-14 w-14 text-red-500" />
                                )
                        )
                        }
                        <h3 className={`mb-2 text-2xl font-bold ${type === "success" ? "text-green-500" : "text-red-500"}`}>
                            {title}
                        </h3>
                        {type === "success" && (
                            <>
                                {amout && (
                                    <>
                                        <p className="mb-0 text-base font-normal text-gray-500 dark:text-gray-400">
                                            Available Balance
                                        </p>
                                        <h3 className="mb-1 text-xl font-bold text-green-500 dark:text-green-500">
                                            {amout} USDT
                                        </h3>
                                    </>
                                )}

                                {transactionId && <p className="mb-1 break-all text-sm text-gray-500 dark:text-gray-400">{transactionId}</p>}
                            </>
                        )}

                        <h3 className="mb-5 text-base font-normal text-gray-900 dark:text-gray-300">
                            {message}
                        </h3>
                        <div className="flex justify-center gap-4">
                            {/* <Button color="failure">
                                {"Yes, I'm sure"}
                            </Button> */}
                            <Button color="gray" className="cursor-pointer" onClick={onHide}>
                                OK
                            </Button>
                        </div>
                    </div>
                </ModalBody>
            </Modal>
        </>
    );
}

export default Confirmation;