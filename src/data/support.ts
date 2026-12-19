export interface TestimonialItem {
  id: string;
  customerName: string;
  roleOrLabel: string;
  feedback: string;
  rating: number;
  photo?: string;
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Editable sample testimonial placeholders.
 * Replace these entries with genuine customer reviews when available.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    customerName: 'Sample Customer 01 (Placeholder)',
    roleOrLabel: 'Sample Testimonial · Replace with verified review',
    feedback:
      'Sample placeholder feedback: Replace this text with genuine feedback from a musician who has played a Vinayak Flutes bamboo Bansuri.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'sample-2',
    customerName: 'Sample Customer 02 (Placeholder)',
    roleOrLabel: 'Sample Testimonial · Replace with verified review',
    feedback:
      'Sample placeholder feedback: Share an authentic customer story about bamboo tone, comfort, or ordering experience.',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'sample-3',
    customerName: 'Sample Customer 03 (Placeholder)',
    roleOrLabel: 'Sample Testimonial · Replace with verified review',
    feedback:
      'Sample placeholder feedback: Add a real musician review and optional customer photograph in src/data/support.ts.',
    rating: 5,
    isPlaceholder: true,
  },
];

/**
 * Editable Frequently Asked Questions for VINAYAK FLUTES.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What types of flutes are available?',
    answer:
      'We offer Natural Flutes, Middle Flutes, Sharp Flutes, and Other Flutes across Fry Bamboo, Natural Bamboo, and Assam Bamboo selections.',
  },
  {
    id: 'faq-2',
    question:
      'What is the difference between Natural, Middle and Sharp flutes?',
    answer:
      'Natural, Middle, and Sharp flutes correspond to different musical registers and scale temperaments. If you are unsure which scale suits your voice or repertoire, please contact us on WhatsApp and we will guide you.',
  },
  {
    id: 'faq-3',
    question: 'What is the difference between Fry Bamboo and Natural Bamboo?',
    answer:
      'Fry Bamboo is gently flame-cured for a warm, caramelized amber finish, while Natural Bamboo retains its unbleached, sun-cured pale golden appearance. Reach out to us if you would like advice on choosing between the two.',
  },
  {
    id: 'faq-4',
    question: 'Do you offer Assam Bamboo flutes?',
    answer:
      'Yes, Assam Bamboo Flutes are featured in our Special Collection and across select flute models in our catalogue.',
  },
  {
    id: 'faq-5',
    question: 'Are your flutes suitable for beginners?',
    answer:
      'Yes. Since 2018, Vinayak Flutes has been dedicated to creating bamboo flutes for musicians at every stage of their musical journey. Contact us for personalized beginner scale recommendations.',
  },
  {
    id: 'faq-6',
    question: 'How can I place an order?',
    answer:
      'Add your chosen flutes to the Shopping Bag, open the bag, fill in your delivery details, and click "ORDER ON WHATSAPP" to send your pre-filled order directly to us.',
  },
  {
    id: 'faq-7',
    question: 'Can I enquire about a specific flute?',
    answer:
      'Yes. Every product detail page and our 3D studio viewer includes a direct WhatsApp Enquiry button, or you can message us through the Contact section below.',
  },
  {
    id: 'faq-8',
    question: 'How can I contact Vinayak Flutes?',
    answer:
      'You can reach us directly via WhatsApp, email, or the Contact form in the Contact section of this website.',
  },
];
