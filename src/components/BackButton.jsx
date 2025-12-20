import { ArrowLeft } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <Button
      type="back"
      onClick={(e) => {
        e.preventDefault();
        navigate(-1);
      }}
    >
      <ArrowLeft size={16} /> Back
    </Button>
  );
}

export default BackButton;
