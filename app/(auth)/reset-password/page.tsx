import { Suspense } from "react";
import ResetPasswordForm from "./reset-password-form";


const ResetPasswordPage = () => {
    return <Suspense fallback={<p>Loading...</p>}>
        <ResetPasswordForm />
    </Suspense>;
};

export default ResetPasswordPage;
