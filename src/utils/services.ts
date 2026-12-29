export const services = {
  preventiveCare: {
    title: "Preventive Care",
    description: "Proactive dentistry focused on maintaining oral health and preventing future dental issues.",
    items: [
      {
        name: "Dental Checkup",
        description: "Stay ahead of dental problems with regular exams. Our team checks for cavities, gum disease, and more to ensure long-term oral health.",
        href: "/services/dental-checkup",
        icon: "🦷"
      },
      {
        name: "Teeth Cleaning",
        description: "Remove plaque, tartar, and surface stains with gentle professional cleanings. Keep your smile fresh and gums healthy.",
        href: "/services/teeth-cleaning",
        icon: "✨"
      },
      {
        name: "Pediatric Dentistry",
        description: "Gentle, fun, and positive dental care for children of all ages. We create a happy dental home for your little ones.",
        href: "/services/pediatric-dentistry",
        icon: "🧸"
      },
      {
        name: "Oral Cancer Screening",
        description: "Early detection saves lives. We offer quick, non-invasive screenings during routine visits to catch warning signs early.",
        href: "/services/oral-cancer-screening",
        icon: "🔍"
      },
      {
        name: "Gum Disease Treatment",
        description: "Bleeding or swollen gums? Deep cleaning removes buildup below the gums to help them heal.",
        href: "/services/gum-disease-treatment",
        icon: "🩺"
      }
    ]
  },
  cosmeticDentistry: {
    title: "Cosmetic Dentistry",
    description: "Enhance the appearance of your smile with our aesthetic dental treatments.",
    items: [
      {
        name: "Invisalign®",
        description: "Clear aligners to straighten teeth discreetly without metal braces. Perfect for adults and teens.",
        href: "/services/invisalign",
        icon: "✨"
      },
      {
        name: "Teeth Whitening",
        description: "Safe, in-office whitening treatments designed to noticeably brighten your smile.",
        href: "/services/teeth-whitening",
        icon: "😁"
      },
      {
        name: "Dental Veneers",
        description: "Correct chipped, stained, or uneven teeth with custom-designed porcelain veneers that blend seamlessly with your natural smile.",
        href: "/services/dental-veneers",
        icon: "💎"
      },
      {
        name: "Lumineers",
        description: "A thinner, no-drill alternative to veneers that preserves your natural tooth enamel while transforming your smile.",
        href: "/services/lumineers",
        icon: "🌟"
      }
    ]
  },
  restorativeCare: {
    title: "Restorative Care",
    description: "Repair damaged or missing teeth to restore function, comfort, and confidence.",
    items: [
      {
        name: "Emergency Dentistry",
        description: "Fast relief for severe toothaches, broken teeth, and dental accidents. Same-day visits may be available.",
        href: "/services/emergency-dentistry",
        icon: "🚑"
      },
      {
        name: "Dental Fillings",
        description: "Repair cavities and small chips with tooth-colored fillings while saving as much of your natural tooth as possible.",
        href: "/services/dental-fillings",
        icon: "🦷"
      },
      {
        name: "Dental Crowns",
        description: "Cover and protect a cracked, weak or heavily filled tooth so you can chew comfortably.",
        href: "/services/dental-crowns",
        icon: "👑"
      },
      {
        name: "Tooth Extractions",
        description: "Careful removal of a tooth that can't be saved, with clear aftercare and replacement options.",
        href: "/services/tooth-extractions",
        icon: "📋"
      },
      {
        name: "Dental Implants",
        description: "Replace missing teeth with secure, natural-looking implants - a durable, long-term option.",
        href: "/services/dental-implants",
        icon: "🦿"
      },
      {
        name: "Root Canal",
        description: "Save infected or damaged teeth with precise root canal therapy that relieves pain and protects your smile.",
        href: "/services/root-canal",
        icon: "🔧"
      },
      {
        name: "Dentures",
        description: "Custom-fit full or partial dentures to restore your bite and facial structure with comfort and confidence.",
        href: "/services/dentures",
        icon: "😄"
      }
    ]
  }
};

export type ServiceItem = {
  name: string;
  description: string;
  href: string;
  icon: string;
};

export type ServiceCategory = {
  title: string;
  description: string;
  items: ServiceItem[];
};

export type Services = {
  [key: string]: ServiceCategory;
};

export default services;
