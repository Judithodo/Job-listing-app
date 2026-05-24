import { useState } from "react";

type JobCardProps = {
  title: string;
  company: string;
  location: string;
  salary: string;
};

function JobCard({
  title,
  company,
  location,
  salary,
}: JobCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
      }}
    >
      <h2>{title}</h2>

      <button
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <div>
          <p>Company: {company}</p>
          <p>Location: {location}</p>
          <p>Salary: {salary}</p>
        </div>
      )}
    </div>
  );
}

export default JobCard;