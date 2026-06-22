import { useState } from "react";
import Breadcrumb from "../components/Breadcrumb";
import { Button, Card, Label, TextInput, Textarea } from "flowbite-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };
  

  const appEmail = import.meta.env.VITE_APP_EMAIL;
  const appPhone = import.meta.env.VITE_APP_PHONE;
  const bannerImage = import.meta.env.VITE_BANNER_IMAGE;
  return (
    <>
      <Breadcrumb
        title="Contact Us"
        url={bannerImage}
      />
      <section className="bg-white dark:bg-gray-900 px-4">
        <div className="py-4 px-1 mx-auto lg:py-6">
          <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="h-100 relative">
                <img
                  src="./cartoon-bg.png"
                  className="h-100"
                />
                <div className="absolute top-0 left-0 w-full h-full">
                  <img
                    src="./cartoon.png"
                    alt=""
                  />
                </div>
              </div>
              <div>
                <h2 className="text-gray-900 dark:text-white text-3xl font-extrabold mb-2">
                  Get in Touch
                </h2>
                <Card>
                  <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <div>
                      <div className="mb-2 block">
                        <Label htmlFor="email">Your Email</Label>
                      </div>
                      <TextInput
                        id="email"
                        name="email"
                        type="email"
                        placeholder={appEmail || "your@email.com"}
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <div className="mb-2 block">
                        <Label htmlFor="phone">Your Phone</Label>
                      </div>
                      <TextInput
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder={appPhone || "+1 234 567 890"}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <div className="mb-2 block">
                        <Label htmlFor="message">Your Message</Label>
                      </div>
                      <Textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Write your message here..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <Button type="submit">Submit</Button>
                  </form>

                  {isSubmitted && (
                    <p className="text-green-600 text-sm mt-2">
                      ✅ Your message has been sent successfully!
                    </p>
                  )}
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
