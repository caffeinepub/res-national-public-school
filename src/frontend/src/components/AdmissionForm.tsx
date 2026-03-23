import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const classes = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
];
const features = [
  "English Medium from Nursery to Class 10",
  "Experienced and Caring Faculty",
  "Affordable Fee Structure",
  "Safe & Disciplined Campus",
];

export default function AdmissionForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    cls: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Admission Inquiry:\nName: ${form.name}\nPhone: ${form.phone}\nClass: ${form.cls}\nMessage: ${form.message}`;
    window.open(
      `https://wa.me/919876543210?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <section id="admission" className="py-16 lg:py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white reveal-left">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Admissions 2026–27
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Enroll Your Child Today
            </h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Give your child the gift of quality education. RES. National
              Public School offers a nurturing environment where students grow
              academically, socially, and emotionally. Join our family today!
            </p>
            <div className="space-y-3">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-gold text-lg">✓</span>
                  <span className="text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-card-hover reveal-right">
            <h3 className="font-bold text-navy text-xl mb-6">
              Fill Admission Form
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label
                  htmlFor="student-name"
                  className="text-navy font-medium text-sm mb-1.5 block"
                >
                  Student Name *
                </Label>
                <Input
                  id="student-name"
                  placeholder="Enter student's full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="border-border rounded-xl"
                  data-ocid="admission.name.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="parent-phone"
                  className="text-navy font-medium text-sm mb-1.5 block"
                >
                  Parent Phone *
                </Label>
                <Input
                  id="parent-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  className="border-border rounded-xl"
                  data-ocid="admission.phone.input"
                />
              </div>
              <div>
                <Label
                  htmlFor="class-select"
                  className="text-navy font-medium text-sm mb-1.5 block"
                >
                  Class Applying For *
                </Label>
                <Select
                  onValueChange={(val) => setForm({ ...form, cls: val })}
                  required
                >
                  <SelectTrigger
                    id="class-select"
                    className="rounded-xl border-border"
                    data-ocid="admission.class.select"
                  >
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label
                  htmlFor="message"
                  className="text-navy font-medium text-sm mb-1.5 block"
                >
                  Message (Optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Any specific questions or requirements..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={3}
                  className="rounded-xl border-border resize-none"
                  data-ocid="admission.message.textarea"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-3.5 rounded-xl transition-all duration-200 shadow-gold hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
                data-ocid="admission.enroll.submit_button"
              >
                <span>🎓</span>
                <span>Enroll Now via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
