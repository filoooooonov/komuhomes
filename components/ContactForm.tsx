import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FiSend } from "react-icons/fi";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      // Handle form submission
      console.log(formData);
      alert("Form submitted! (This is a demo)");
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-6 bg-stone-50 border-4 overflow-hidden border-stone-200 rounded-4xl p-12 shadow-xl shadow-stone-200/50"
    >
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
        <Input
          type="text"
          placeholder="First name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
          className=""
        />
        <Input
          type="text"
          placeholder="Last name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
          className=""
        />
      </div>

      <Input
        type="email"
        placeholder="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        className=""
      />

      <Textarea
        placeholder="Message"
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
        className="min-h-[120px] sm:min-h-[150px] "
      />

      <Button
        type="submit"
        disabled={isLoading}
        className={cn(
          "w-full sm:w-auto",
          isLoading && "opacity-50 cursor-not-allowed"
        )}
      >
        {isLoading ? (
          <span>
            <Loader2 className="w-4 h-4 animate-spin" /> "Sending..."
          </span>
        ) : (
          "Send message"
        )}
      </Button>

      {errorMessage && (
        <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
      )}
    </form>
  );
}
