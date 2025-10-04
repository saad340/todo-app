import { Link } from "react-router-dom";

function HomeScreen() {
  const categories = [
    { name: "Today", tasks: 4, icon: "☀️" },
    { name: "Planned", tasks: 2, icon: "🗓️" },
    { name: "Personal", tasks: 6, icon: "👤" },
    { name: "Work", tasks: 5, icon: "💼" },
    { name: "Shopping", tasks: 8, icon: "🛍️" },
  ];

  return (
    <div className="screen">
      <h2>Hello User 👋</h2>
      <p>Today you have {categories.length} categories</p>
      <div className="card-list">
        {categories.map((c, i) => (
          <Link to="/tasks" key={i} className="card">
            <span className="icon">{c.icon}</span>
            <div>
              <h3>{c.name}</h3>
              <p>{c.tasks} Tasks</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HomeScreen;
