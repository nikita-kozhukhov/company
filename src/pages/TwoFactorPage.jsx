import { useNavigate } from "react-router-dom";
import TwoFactorForm from "../components/TwoFactorForm";
import Logo from "../assets/svgs/Logo.svg";
import Arrow from "../assets/svgs/Arrow.svg";
import FormHeader from "../components/FormHeader";

function TwoFactorPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="relative bg-white p-8 rounded-lg w-form flex flex-col items-center justify-start gap-4">
        <button
          type="button"
          onClick={handleBack}
          className="absolute left-12 top-6"
        >
          <Arrow />
        </button>

        <Logo />

        <FormHeader
          title="Two-Factor Authentication"
          subtitle={`Enter the 6-digit code from the Google\nAuthenticator app`}
        />

        <TwoFactorForm />
      </div>
    </div>
  );
}

export default TwoFactorPage;
