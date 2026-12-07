import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaEnvelope, FaPhone, FaLocationDot, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import SectionHead from "./SectionHead";
import { profile } from "../data";

const reach = [
  { icon: FaEnvelope, label: "Email", value: profile.email, href: "mailto:" + profile.email, hue: "blue" },
  { icon: FaPhone, label: "Phone", value: profile.phone, href: "tel:" + profile.phone.replace(/-/g, ""), hue: "mint" },
  { icon: FaLinkedinIn, label: "LinkedIn", value: "nikhil-sharma", href: profile.linkedin, hue: "cyan" },
  { icon: FaGithub, label: "GitHub", value: "NikhilSharma75", href: profile.github, hue: "gold" },
  { icon: FaLocationDot, label: "Location", value: profile.location, hue: "blue" },
];

function ReachCard({ icon: Icon, label, value, href, hue }) {
  const body = (
    <>
      <span className="reach__icon"><Icon aria-hidden="true" /></span>
      <span><span className="reach__label">{label}</span><span className="reach__value">{value}</span></span>
    </>
  );
  return href ? (
    <a className="card reach" data-hue={hue} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{body}</a>
  ) : (
    <div className="card reach" data-hue={hue}>{body}</div>
  );
}

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("https://getform.io/f/akkgjwqa", data);
      toast.success("Message sent. I'll reply by email.");
      reset();
    } catch (err) {
      toast.error("Message not sent. Check your connection and try again.");
    }
  };

  return (
    <section id="contact" className="section section--tint">
      <div className="wrap">
        <SectionHead title="Let's build something">
          I'm open to full stack roles and freelance projects. Send a message and I'll reply by email.
        </SectionHead>
        <div className="contact">
          <div className="reach-list">
            {reach.map((r) => <ReachCard key={r.label} {...r} />)}
          </div>
          <form className="card form" data-hue="blue" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="field">
              <span>Full name</span>
              <input type="text" autoComplete="name" aria-invalid={!!errors.name}
                {...register("name", { required: "Enter your name" })} />
              {errors.name && <em role="alert">{errors.name.message}</em>}
            </label>
            <label className="field">
              <span>Email address</span>
              <input type="email" autoComplete="email" aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Enter your email address",
                  pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address, like name@example.com" },
                })} />
              {errors.email && <em role="alert">{errors.email.message}</em>}
            </label>
            <label className="field">
              <span>Message</span>
              <textarea rows="5" aria-invalid={!!errors.message}
                {...register("message", { required: "Write a message" })} />
              {errors.message && <em role="alert">{errors.message.message}</em>}
            </label>
            <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
