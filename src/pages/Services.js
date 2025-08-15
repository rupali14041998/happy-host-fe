import React from "react";
import "./Services.css";

const Services = ({ user }) => {
  const yogaServices = [
    {
      id: 1,
      title: "Morning Flow Yoga",
      description: `Morning Flow Yoga is a revitalizing session designed to awaken your body and mind, combining gentle stretches, flowing sequences, and mindful breathing to enhance energy, focus, and flexibility. It gradually warms muscles, improves circulation, releases tension in shoulders, neck, and back, and cultivates inner calm. Meditation pauses and alignment focus strengthen both body and mind, setting a serene tone for the day. Suitable for beginners and intermediate practitioners, it builds posture, balance, and holistic wellness.`
    },
    {
      id: 2,
      title: "Power Yoga Blast",
      description: `Power Yoga Blast is a vigorous, high-energy session that builds strength, stamina, and endurance. Dynamic sequences flow through sun salutations, standing poses, lunges, and arm balances, enhancing cardiovascular health and core stability. Mindful breathing and controlled transitions cultivate focus and resilience. It is designed for practitioners seeking an intense physical and mental challenge while improving flexibility, coordination, and confidence.`
    },
    {
      id: 3,
      title: "Gentle Evening Yoga",
      description: `Gentle Evening Yoga focuses on relaxation and restorative stretches to release tension after a long day. Slow, mindful movements, supported postures, and breathing exercises calm the nervous system, improve sleep quality, and reduce muscle soreness. Incorporating gentle twists, forward bends, and meditation, it enhances flexibility, posture, and mental clarity. Suitable for all levels, this session fosters balance and inner peace in preparation for restful sleep.`
    },
    {
      id: 4,
      title: "Yoga for Flexibility",
      description: `Yoga for Flexibility targets tight muscles and stiff joints with deep stretches, dynamic flows, and alignment-focused sequences. It emphasizes hamstrings, hips, shoulders, and spine while improving posture and reducing injury risk. Integrating breathing techniques and mindful movement, this practice enhances mobility, coordination, and body awareness. Over time, flexibility, core strength, and graceful movement improve, making it ideal for daily practice or athletic support.`
    },
    {
      id: 5,
      title: "Core Strength Yoga",
      description: `Core Strength Yoga emphasizes strengthening the abdominal, back, and pelvic muscles through engaging postures and controlled flows. Integrating planks, twists, balance poses, and mindful breathing, it enhances posture, stability, and overall body strength. This session improves endurance, coordination, and body awareness while reducing lower back tension. Suitable for all levels, it encourages resilience, alignment, and a strong foundation for other physical activities.`
    },
    {
      id: 6,
      title: "Prenatal Yoga",
      description: `Prenatal Yoga provides gentle, safe stretches and poses tailored for expectant mothers. It improves comfort, reduces pregnancy-related tension, enhances circulation, and supports emotional well-being. Emphasis is placed on breathing, posture, and pelvic alignment, with modifications for each trimester. Meditation and relaxation practices help manage stress and prepare the mind and body for childbirth.`
    },
    {
      id: 7,
      title: "Hot Yoga Session",
      description: `Hot Yoga Session is practiced in a heated environment to boost flexibility, detoxify the body, and promote cardiovascular endurance. Warm temperatures allow deeper stretching and muscle release. The class combines flowing sequences, strength postures, and mindful breathing, improving stamina, circulation, and resilience. Practitioners experience increased focus, mental clarity, and a sense of invigoration.`
    },
    {
      id: 8,
      title: "Meditative Yoga",
      description: `Meditative Yoga blends traditional yoga postures with deep meditation techniques. The session focuses on slow, mindful movements, breathwork, and introspection to calm the mind and enhance body awareness. It promotes emotional balance, reduces stress, and strengthens concentration while maintaining gentle physical engagement. Ideal for cultivating mindfulness and inner peace.`
    },
    {
      id: 9,
      title: "Couples Yoga",
      description: `Couples Yoga encourages bonding, trust, and communication through partner poses and interactive sequences. It incorporates stretches, balance poses, and breathing exercises that require teamwork and connection. This practice builds emotional closeness, coordination, and mutual support while enhancing flexibility, strength, and mindfulness. Suitable for all experience levels.`
    },
    {
      id: 10,
      title: "Kids Yoga Fun",
      description: `Kids Yoga Fun makes yoga playful and engaging for children through creative poses, games, and storytelling. It improves flexibility, balance, focus, and coordination while encouraging emotional expression and social interaction. Mindful breathing and relaxation exercises teach children calmness, awareness, and confidence in a safe, fun environment.`
    },
    {
      id: 11,
      title: "Yoga for Back Pain",
      description: `Yoga for Back Pain focuses on therapeutic postures to relieve tension, strengthen supporting muscles, and improve posture. Gentle stretches, core engagement, and alignment-based flows reduce discomfort and enhance spinal mobility. Breathing and mindfulness techniques aid in pain management and stress reduction. Suitable for all levels, it promotes long-term back health and resilience.`
    },
    {
      id: 12,
      title: "Beachside Yoga",
      description: `Beachside Yoga integrates the calming atmosphere of the seaside into yoga practice. Gentle flows, meditation, and mindful breathing are combined with natural surroundings to enhance relaxation and focus. Sun salutations, stretching, and grounding exercises improve flexibility, balance, and mental clarity. Ideal for connecting with nature and revitalizing body and mind.`
    },
    {
      id: 13,
      title: "Sunset Yoga",
      description: `Sunset Yoga offers flowing sequences timed with the setting sun, creating a serene environment for practice. It combines gentle stretches, balance postures, and mindful breathing to relax the body, calm the mind, and improve flexibility. Meditation during sunset encourages reflection, gratitude, and emotional balance, making the session restorative and inspiring.`
    },
    {
      id: 14,
      title: "Restorative Yoga",
      description: `Restorative Yoga emphasizes deep relaxation using props and supported postures. Slow, gentle movements release tension, improve flexibility, and restore energy. Breath awareness and meditation enhance mental clarity and reduce stress. This session is suitable for all levels, promoting recovery, emotional calm, and overall wellness through mindful, restorative practice.`
    },
    {
      id: 15,
      title: "Balance & Harmony Yoga",
      description: `Balance & Harmony Yoga focuses on stability, coordination, and body-mind alignment. Poses include standing balances, core engagement, and controlled flows to improve proprioception and posture. Mindful breathing enhances focus and calmness. Regular practice strengthens muscles, increases flexibility, and promotes mental clarity, harmony, and inner equilibrium.`
    },
    {
      id: 16,
      title: "Yoga for Runners",
      description: `Yoga for Runners targets muscles used in running, including hamstrings, quads, calves, and hips. Stretching, strengthening, and balance sequences prevent injury, improve flexibility, and enhance performance. Breathwork and mindful movement support recovery and focus. Ideal for runners of all levels seeking physical resilience and mental clarity.`
    },
    {
      id: 17,
      title: "Detox Yoga Flow",
      description: `Detox Yoga Flow integrates twisting postures, dynamic sequences, and deep breathing to stimulate circulation, aid digestion, and support toxin elimination. The session combines energizing flows with restorative stretches, enhancing flexibility, core strength, and vitality. Mindful meditation promotes mental clarity and rejuvenation.`
    },
    {
      id: 18,
      title: "Chakra Balancing Yoga",
      description: `Chakra Balancing Yoga focuses on aligning the body's energy centers through specific postures, breathwork, and meditation. Sequences target physical, emotional, and mental balance, fostering vitality, emotional stability, and awareness. Poses include gentle stretches, twists, and restorative flows to enhance flexibility and energy flow.`
    },
    {
      id: 19,
      title: "Yoga for Seniors",
      description: `Yoga for Seniors is a gentle practice designed to improve mobility, strength, and balance for older adults. It includes supported stretches, seated and standing postures, and mindful breathing to reduce stiffness, maintain joint health, and enhance overall wellness. The session promotes relaxation, focus, and emotional well-being in a safe environment.`
    },
    {
      id: 20,
      title: "Yoga Retreat Experience",
      description: `Yoga Retreat Experience offers an immersive, multi-hour session that blends yoga flows, meditation, breathing exercises, and mindfulness practices. Participants engage in holistic sequences to rejuvenate the body, calm the mind, and cultivate emotional balance. The retreat-style session fosters deep relaxation, focus, and connection to inner well-being, making it ideal for a transformative yoga journey.`
    }
  ];

  return (
    <div className="services-container">
      {/* HEADER */}
      <header className="header">
        <div className="logo">HappyHost</div>
        <nav>
          <a href="/home">Home</a>
          <a href="/services" className="active">Services</a>
          <a href="/about">About Us</a>
        </nav>
        <div className="user-section">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
            className="profile-pic"
          />
          <span>{user?.name || "Guest"}</span>
          <span className="bell">🔔</span>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="services-list">
        {yogaServices.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-info">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 HappyHost. All Rights Reserved.</p>
        <p>
          Visit our <a href="/about">About Us</a> page to learn more about our mission, team, and values.
        </p>
      </footer>
    </div>
  );
};

export default Services;