"use client";

import Accordion from "@/components/Accordion";

export default function Faq() {
  return (
    <Accordion
      items={[
        { id: "q1", question: "NALA কী?", answer: "একটি আন্তর্জাতিক মানি ট্রান্সফার অ্যাপ যা যুক্তরাজ্য, মার্কিন যুক্তরাষ্ট্র এবং ইইউ (এবং মধ্যপ্রাচ্য) থেকে বিশ্বের অনেক দেশে পাঠাতে দেয়।" },
        { id: "q2", question: "ট্রান্সফার সীমা কত?", answer: "আপনার দেশ এবং অ্যাকাউন্টের ধরনের উপর নির্ভর করে, আপনি প্রতিদিন ১০,০০,০০০ টাকা (বা সমতুল্য) পর্যন্ত পাঠাতে পারেন।" },
        { id: "q3", question: "কোন কোন দেশে পাঠাতে পারি?", answer: "যুক্তরাজ্য, মার্কিন যুক্তরাষ্ট্র এবং ইইউ থেকে আফ্রিকা ও এশিয়ার বেশ কয়েকটি দেশে — আরও দেশ যোগ করা হচ্ছে।" },
        { id: "q4", question: "ট্রান্সফার কত দ্রুত পৌঁছায়?", answer: "গন্তব্য এবং পেমেন্ট পদ্ধতির উপর নির্ভর করে ৯৫% ট্রান্সফার তাৎক্ষণিক সম্পন্ন হয়।" },
        { id: "b1", question: "NALA বিজনেস কীভাবে কাজ করে?", answer: "আমরা স্থানীয় রিসেলারদের মাধ্যমে সম্প্রসারণ করি এবং বাল্ক সেটেলমেন্টের জন্য প্রতিযোগিতামূলক এক্সচেঞ্জ রেট অফার করি।" },
        { id: "b2", question: "ব্যবসায়িক অ্যাকাউন্ট খুলতে কী লাগে?", answer: "বৈধ আইডি এবং মৌলিক KYC নথি।" },
        { id: "b3", question: "ব্যবসায়িক রেট কীভাবে পাব?", answer: (
          <span>
            <a className="underline" href="https://wa.me/?text=I want to learn about NALA Business rates" target="_blank" rel="noopener noreferrer">WhatsApp</a>-এ আমাদের টিমের সাথে কথা বলুন।
          </span>
        ) },
      ]}
      defaultOpenId="q1"
      variant="light"
    />
  );
}


