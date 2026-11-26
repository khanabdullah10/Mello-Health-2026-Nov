export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  tag: string;
  image: string;
  aspectClass?: string;
  excerpt: string;
  content?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "5 Everyday Habits for a Healthier Heart",
    slug: "5-everyday-habits-for-a-healthier-heart",
    date: "July 24, 2025",
    readTime: "5 min read",
    tag: "Cardiology",
    image: "/images/blog-1.webp",
    aspectClass: "aspect-[414/591]",
    excerpt: "Small, consistent daily changes in your routine—from hydration to brief physical movement—can dramatically enhance your cardiovascular resilience and longevity.",
    content: [
      "Maintaining cardiovascular health does not require radical overnight lifestyle changes. Medical research consistently reveals that sustainable, small daily choices compound over time into robust cardiovascular defenses.",
      "1. Prioritize Morning Aerobic Movement: A brisk 20-minute morning walk encourages vascular elasticity and sets an optimal blood pressure baseline for your workday.",
      "2. Reduce Hidden Sodium in Prepared Meals: High sodium elevates vascular tension. Replacing processed convenience foods with potassium-rich whole foods like spinach, bananas, and avocados restores electrolyte equilibrium.",
      "3. Protect 7-8 Hours of Uninterrupted Sleep: While you sleep, your heart rate dips and your blood pressure decreases, giving your arterial walls critical downtime to recuperate.",
      "4. Manage Chronic Stress: Elevated cortisol and adrenaline increase arterial stiffness. Dedicating 10 minutes to deep diaphragmatic breathing significantly lowers resting pulse rate.",
      "5. Regular Diagnostic Checkups: Routine blood lipid panels and arterial pressure checks identify asymptomatic warning signs long before complications occur."
    ]
  },
  {
    id: "2",
    title: "Signs It’s Time to Visit Your Family Doctor",
    slug: "signs-its-time-to-visit-your-family-doctor",
    date: "July 24, 2025",
    readTime: "10 min read",
    tag: "General Health",
    image: "/images/blog-2.webp",
    aspectClass: "aspect-[414/422]",
    excerpt: "Ignoring minor aches and subtle body signals can turn manageable health issues into acute medical emergencies. Learn the key signals that warrant a clinic visit.",
    content: [
      "Many patients hesitate to schedule clinic appointments, attributing symptoms to fatigue, aging, or stress. However, recognizing subtle biological red flags early is key to preventative medicine.",
      "Persistent Unexplained Fatigue: When adequate sleep fails to restore your energy levels, it may point towards underlying thyroid imbalance, anemia, or metabolic deficiencies.",
      "Sudden Changes in Weight or Appetite: Rapid fluctuation without dietary alterations warrants a comprehensive metabolic and gastrointestinal evaluation.",
      "Chronic Digestive Distress: Ongoing reflux, abdominal cramping, or irregular bowel routines should be evaluated by a healthcare professional rather than treated with over-the-counter band-aids.",
      "Lingering Respiratory Symptoms: A cough lasting longer than three weeks, or shortness of breath during routine stairs, deserves a thorough chest examination."
    ]
  },
  {
    id: "3",
    title: "How Stress Affects Your Body and Mind",
    slug: "how-stress-affects-your-body-and-mind",
    date: "July 24, 2025",
    readTime: "7 min read",
    tag: "Mental Wellness",
    image: "/images/blog-3.webp",
    aspectClass: "aspect-[414/317]",
    excerpt: "Understand the biochemical link between chronic psychological tension, neurological balance, gut inflammation, and systemic physical well-being.",
    content: [
      "The human nervous system evolved to handle short bursts of acute stress—the evolutionary fight-or-flight response. However, chronic modern stressors keep the sympathetic nervous system continuously activated.",
      "The Gut-Brain Axis: Over 80% of serotonin is synthesized in the digestive tract. High stress disrupts gut microbiota, causing bloating, nausea, and systemic immune inflammation.",
      "Muscle Tension & Tension Headaches: Continuous shoulder and neck tightness often culminates in chronic migraines and jaw clenching.",
      "Actionable Relaxation Protocols: Integrating progressive muscle relaxation, somatic mindfulness, and scheduled offline disconnect intervals helps reset your vagus nerve and parasympathetic recovery systems."
    ]
  }
];
