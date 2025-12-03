// Student Health Data
const studentsData = [
  {
    id: 1,
    name: "Emma Johnson",
    age: 12,
    grade: 7,
    parentId: 1,
    bloodPressure: { systolic: 110, diastolic: 70 },
    sleepHours: 8.5,
    waterIntake: 6, // glasses per day
    bmi: 18.5,
    heartRate: 75,
    weight: 45, // kg
    height: 155, // cm
    lastCheckup: "2025-11-15",
  },
  {
    id: 2,
    name: "Liam Smith",
    age: 10,
    grade: 5,
    parentId: 2,
    bloodPressure: { systolic: 105, diastolic: 68 },
    sleepHours: 7,
    waterIntake: 4,
    bmi: 16.8,
    heartRate: 80,
    weight: 35,
    height: 145,
    lastCheckup: "2025-11-20",
  },
  {
    id: 3,
    name: "Olivia Brown",
    age: 14,
    grade: 9,
    parentId: 1,
    bloodPressure: { systolic: 118, diastolic: 75 },
    sleepHours: 6.5,
    waterIntake: 5,
    bmi: 20.2,
    heartRate: 72,
    weight: 52,
    height: 160,
    lastCheckup: "2025-11-10",
  },
  {
    id: 4,
    name: "Noah Davis",
    age: 8,
    grade: 3,
    parentId: 3,
    bloodPressure: { systolic: 100, diastolic: 65 },
    sleepHours: 9,
    waterIntake: 7,
    bmi: 15.5,
    heartRate: 85,
    weight: 28,
    height: 135,
    lastCheckup: "2025-11-18",
  },
  {
    id: 5,
    name: "Ava Wilson",
    age: 13,
    grade: 8,
    parentId: 4,
    bloodPressure: { systolic: 115, diastolic: 72 },
    sleepHours: 7.5,
    waterIntake: 6,
    bmi: 19.1,
    heartRate: 78,
    weight: 48,
    height: 158,
    lastCheckup: "2025-11-22",
  },
  {
    id: 6,
    name: "Ethan Martinez",
    age: 11,
    grade: 6,
    parentId: 5,
    bloodPressure: { systolic: 108, diastolic: 70 },
    sleepHours: 8,
    waterIntake: 5,
    bmi: 17.8,
    heartRate: 76,
    weight: 40,
    height: 150,
    lastCheckup: "2025-11-12",
  },
  {
    id: 7,
    name: "Sophia Anderson",
    age: 9,
    grade: 4,
    parentId: 2,
    bloodPressure: { systolic: 102, diastolic: 66 },
    sleepHours: 8.5,
    waterIntake: 6,
    bmi: 16.2,
    heartRate: 82,
    weight: 30,
    height: 140,
    lastCheckup: "2025-11-25",
  },
  {
    id: 8,
    name: "Mason Thomas",
    age: 14,
    grade: 9,
    parentId: 3,
    bloodPressure: { systolic: 120, diastolic: 78 },
    sleepHours: 6,
    waterIntake: 4,
    bmi: 21.5,
    heartRate: 70,
    weight: 58,
    height: 165,
    lastCheckup: "2025-11-08",
  },
  {
    id: 9,
    name: "Isabella Garcia",
    age: 7,
    grade: 2,
    parentId: 6,
    bloodPressure: { systolic: 98, diastolic: 62 },
    sleepHours: 10,
    waterIntake: 6,
    bmi: 15.0,
    heartRate: 88,
    weight: 25,
    height: 130,
    lastCheckup: "2025-11-20",
  },
  {
    id: 10,
    name: "James Rodriguez",
    age: 12,
    grade: 7,
    parentId: 4,
    bloodPressure: { systolic: 112, diastolic: 71 },
    sleepHours: 7.5,
    waterIntake: 5,
    bmi: 18.9,
    heartRate: 74,
    weight: 46,
    height: 156,
    lastCheckup: "2025-11-16",
  },
  {
    id: 11,
    name: "Mia Lopez",
    age: 10,
    grade: 5,
    parentId: 5,
    bloodPressure: { systolic: 106, diastolic: 69 },
    sleepHours: 8,
    waterIntake: 7,
    bmi: 17.0,
    heartRate: 79,
    weight: 36,
    height: 147,
    lastCheckup: "2025-11-14",
  },
  {
    id: 12,
    name: "Benjamin Lee",
    age: 13,
    grade: 8,
    parentId: 6,
    bloodPressure: { systolic: 116, diastolic: 73 },
    sleepHours: 7,
    waterIntake: 5,
    bmi: 19.8,
    heartRate: 73,
    weight: 50,
    height: 159,
    lastCheckup: "2025-11-19",
  },
  {
    id: 13,
    name: "Charlotte White",
    age: 8,
    grade: 3,
    parentId: 1,
    bloodPressure: { systolic: 101, diastolic: 64 },
    sleepHours: 9,
    waterIntake: 6,
    bmi: 15.8,
    heartRate: 84,
    weight: 29,
    height: 136,
    lastCheckup: "2025-11-21",
  },
  {
    id: 14,
    name: "Lucas Harris",
    age: 11,
    grade: 6,
    parentId: 2,
    bloodPressure: { systolic: 109, diastolic: 70 },
    sleepHours: 7.5,
    waterIntake: 5,
    bmi: 18.2,
    heartRate: 77,
    weight: 42,
    height: 152,
    lastCheckup: "2025-11-11",
  },
  {
    id: 15,
    name: "Amelia Clark",
    age: 14,
    grade: 9,
    parentId: 3,
    bloodPressure: { systolic: 117, diastolic: 74 },
    sleepHours: 6.5,
    waterIntake: 4,
    bmi: 20.5,
    heartRate: 71,
    weight: 54,
    height: 162,
    lastCheckup: "2025-11-13",
  },
];

// Parent Data
const parentsData = [
  { id: 1, name: "John & Mary Johnson", email: "johnson@email.com" },
  { id: 2, name: "David & Sarah Smith", email: "smith@email.com" },
  { id: 3, name: "Michael & Lisa Davis", email: "davis@email.com" },
  { id: 4, name: "Robert & Jennifer Wilson", email: "wilson@email.com" },
  { id: 5, name: "William & Linda Martinez", email: "martinez@email.com" },
  { id: 6, name: "Richard & Patricia Garcia", email: "garcia@email.com" },
];

// Function to get student health status
function getHealthStatus(student) {
  const issues = [];

  // Check BMI
  if (student.bmi < 15 || student.bmi > 22) {
    issues.push("bmi");
  }

  // Check sleep
  if (student.sleepHours < 8) {
    issues.push("sleep");
  }

  // Check water intake
  if (student.waterIntake < 6) {
    issues.push("water");
  }

  // Check blood pressure
  if (
    student.bloodPressure.systolic > 120 ||
    student.bloodPressure.diastolic > 80
  ) {
    issues.push("bp");
  }

  if (issues.length >= 3) {
    return "critical";
  } else if (issues.length >= 1) {
    return "warning";
  }
  return "healthy";
}

// Function to generate personalized recommendations
function generateRecommendations(student) {
  const recommendations = [];

  // Water intake recommendations
  if (student.waterIntake < 6) {
    recommendations.push({
      icon: "💧",
      text: "Drink More Water: Aim for at least 6-8 glasses of water daily. Carry a water bottle to school.",
      priority: "high",
    });
  } else if (student.waterIntake < 7) {
    recommendations.push({
      icon: "💧",
      text: "Good Hydration: Keep up the water intake! Try to reach 8 glasses per day.",
      priority: "medium",
    });
  }

  // Sleep recommendations
  if (student.age <= 12 && student.sleepHours < 9) {
    recommendations.push({
      icon: "😴",
      text: `More Sleep Needed: At age ${student.age}, aim for 9-11 hours of sleep. Set a consistent bedtime routine.`,
      priority: "high",
    });
  } else if (student.age > 12 && student.sleepHours < 8) {
    recommendations.push({
      icon: "😴",
      text: "Improve Sleep Schedule: Teenagers need 8-10 hours of sleep. Avoid screens 1 hour before bed.",
      priority: "high",
    });
  }

  // BMI recommendations
  if (student.bmi < 16) {
    recommendations.push({
      icon: "🍎",
      text: "Nutrition Focus: BMI is below healthy range. Consult with a nutritionist for a balanced meal plan.",
      priority: "high",
    });
  } else if (student.bmi > 21) {
    recommendations.push({
      icon: "🏃",
      text: "Active Lifestyle: Encourage 60 minutes of physical activity daily. Join sports or outdoor activities.",
      priority: "medium",
    });
  }

  // Blood pressure recommendations
  if (
    student.bloodPressure.systolic > 115 ||
    student.bloodPressure.diastolic > 75
  ) {
    recommendations.push({
      icon: "🩺",
      text: "Monitor Blood Pressure: Readings are slightly elevated. Reduce salt intake and increase physical activity.",
      priority: "high",
    });
  }

  // Heart rate recommendations
  if (student.heartRate > 85) {
    recommendations.push({
      icon: "❤️",
      text: "Heart Health: Heart rate is elevated. Encourage regular aerobic exercise and reduce stress.",
      priority: "medium",
    });
  }

  // General wellness recommendations
  if (student.age <= 15) {
    recommendations.push({
      icon: "🌞",
      text: "Outdoor Time: Spend at least 30 minutes outdoors daily for vitamin D and mental wellness.",
      priority: "low",
    });

    recommendations.push({
      icon: "🥗",
      text: "Balanced Diet: Include fruits, vegetables, whole grains, and lean proteins in every meal.",
      priority: "medium",
    });

    recommendations.push({
      icon: "🚶",
      text: "Evening Walks: A 15-20 minute walk after dinner improves digestion and sleep quality.",
      priority: "low",
    });
  }

  // Screen time recommendations
  recommendations.push({
    icon: "📱",
    text: "Limit Screen Time: Follow the 20-20-20 rule - every 20 minutes, look 20 feet away for 20 seconds.",
    priority: "medium",
  });

  // Sort by priority
  const priorityOrder = { high: 1, medium: 2, low: 3 };
  recommendations.sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  return recommendations;
}

// Function to get parent's children
function getParentChildren(parentId) {
  return studentsData.filter((student) => student.parentId === parentId);
}

// Function to get student by ID
function getStudentById(id) {
  return studentsData.find((student) => student.id === id);
}

// ES6 Exports for React
export {
  studentsData,
  parentsData,
  getHealthStatus,
  generateRecommendations,
  getParentChildren,
  getStudentById,
};
