use ('management')

db.maintenance_requests.insertMany([
  {
    title: "Water Leakage",
    description: "Pipe leaking in kitchen",
    status: "pending",
    assignedTo: "Amit Verma",
  },
  {
    title: "Electric Issue",
    description: "Light not working",
    status: "in-progress",
    assignedTo: "Sneha Patel",
  },
  {
    title: "AC Not Working",
    description: "AC is not cooling properly",
    status: "pending",
    priority: "high",
    assignedTo: "Ravi Kumar",
  },
  {
    title: "Bathroom Cleaning",
    description: "Deep cleaning required",
    status: "completed",
    priority: "low",
    assignedTo: "Sneha Patel",
    
  },
  {
    title: "Door Lock Issue",
    description: "Main door lock is broken",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Karan Singh",
    
  },
  {
    title: "Lift Maintenance",
    description: "Lift making noise",
    status: "pending",
    priority: "high",
    assignedTo: "Amit Verma",
    
  },
  {
    title: "Water Tank Cleaning",
    description: "Monthly cleaning required",
    status: "scheduled",
    priority: "medium",
    assignedTo: "Ravi Kumar",
  },
]);