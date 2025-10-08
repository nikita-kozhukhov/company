import LoginForm from "../components/LoginForm";
import Logo from "../assets/svgs/Logo.svg";
import FormHeader from "../components/FormHeader";

function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="bg-white p-8 rounded-lg w-form flex flex-col items-center justify-start gap-4">
        <Logo />
        <FormHeader title="Sign in to your account to continue" />
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
