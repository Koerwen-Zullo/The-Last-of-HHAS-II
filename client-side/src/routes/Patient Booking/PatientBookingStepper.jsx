import { Check } from "lucide-react";
import "../../static/CSS/PatientBooking.css";
export default function PatientBookingStepper({ step }) {
  const steps = ["Schedule", "Details", "Confirm", "Success"];
  return (
    <div className="pb-stepper">
      {steps.map((label, i) => {
        const num = i + 1;
        const isCompleted = step > num;
        const isActive = step === num;
        return (
          <div key={label} style={{ display: "flex", alignItems: "center" }}>
            <div className="pb-stepper__step">
              <div
                className={`pb-stepper__circle${isActive ? " pb-stepper__circle--active" : ""}${isCompleted ? " pb-stepper__circle--completed" : ""}`}
              >
                {isCompleted ? <Check size={16} strokeWidth={2.5} /> : num}
              </div>
              <span
                className={`pb-stepper__label${isActive ? " pb-stepper__label--active" : ""}${isCompleted ? " pb-stepper__label--completed" : ""}`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`pb-stepper__line${isCompleted ? " pb-stepper__line--completed" : ""}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
