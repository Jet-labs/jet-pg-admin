import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CONSTANTS } from "../../../constants";

import { Spinner } from "../../components/ui/spinner";
import { useFormik } from "formik";
import logo from "../../../assets/logo.png";
import {
  useAuthActions,
  useAuthState,
} from "../../../logic/contexts/authContext";
import { formValidations } from "../../../utils/formValidation";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
const SignInPage = () => {
  const { firebaseUserState, signInState } = useAuthState();
  const { googleSignIn, emailSignIn } = useAuthActions();
  const navigate = useNavigate();

  const emailSignInForm = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: formValidations.emailSignInFormValidationSchema,
    onSubmit: ({ email, password }) => {
      emailSignIn(email, password);
    },
  });

  useEffect(() => {
    if (firebaseUserState.user) {
      navigate(CONSTANTS.ROUTES.HOME.path());
    }
  }, [firebaseUserState]);

  return (
    <div className="bg-surface-50 flex h-screen w-screen flex-col justify-center items-center overflow-hidden">
      <section className=" md:w-2/3 sm:w-full w-full">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <div className="flex flex-row justify-center items-center mb-6">
            <img className=" w-8 h-8 mr-2  " src={logo} alt="logo" />
            <span className="self-center text-2xl font-bold whitespace-nowrap text-foreground aldrich-logo">
              {CONSTANTS.APP_NAME}
            </span>
          </div>

          <div className="w-full bg-card rounded shadow  md:mt-0 sm:max-w-md xl:p-0">
            <div className="p-5">
              <h1 className="text-xl font-semibold text-foreground mb-3">
                {CONSTANTS.STRINGS.SIGN_IN_FORM_TITLE}
              </h1>
              <form
                className="space-y-3 md:space-y-4"
                onSubmit={emailSignInForm.handleSubmit}
              >
                <div>
                  <Label htmlFor="email" className="mb-1 text-muted-foreground">
                    {CONSTANTS.STRINGS.SIGN_IN_FORM_EMAIL_FIELD_LABEL}
                  </Label>
                  <Input
                    type="email"
                    name="email"
                    id="email"
                    className="bg-surface-50 border-border text-foreground focus-visible:ring-slate-400"
                    placeholder={
                      CONSTANTS.STRINGS.SIGN_IN_FORM_EMAIL_FIELD_PLACEHOLDER
                    }
                    required={true}
                    onChange={emailSignInForm.handleChange}
                    onBlur={emailSignInForm.handleBlur}
                    value={emailSignInForm.values.email}
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="mb-1 text-muted-foreground">
                    {CONSTANTS.STRINGS.SIGN_IN_FORM_PASSWORD_FIELD_LABEL}
                  </Label>
                  <Input
                    type="password"
                    name="password"
                    id="password"
                    className="bg-surface-50 border-border text-foreground focus-visible:ring-slate-400"
                    required={true}
                    onChange={emailSignInForm.handleChange}
                    onBlur={emailSignInForm.handleBlur}
                    value={emailSignInForm.values.password}
                  />
                </div>
                {signInState && signInState.isLoading ? (
                  <div className="w-full flex flex-row justify-center items-center">
                    <Spinner size="small" />
                  </div>
                ) : (
                    <Button
                      htmlType="submit"
                      className="w-full"
                      size="sm"
                  >
                    {CONSTANTS.STRINGS.SIGN_IN_FORM_SUBMIT_BUTTON}
                    </Button>
                )}
                <div className="py-3 flex items-center text-sm text-slate-400 before:flex-1 before:border-t before:border-border before:me-6 after:flex-1 after:border-t after:border-border after:ms-6">
                  Or
                </div>
                <Button

                  onClick={googleSignIn}
                  className="w-full bg-[#4285F4] hover:bg-[#4285F4]/90 text-white"
                  variant="default" // Using default but overriding color
                >
                  <svg
                    className="w-4 h-4 me-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 18 19"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.842 18.083a8.8 8.8 0 0 1-8.65-8.948 8.841 8.841 0 0 1 8.8-8.652h.153a8.464 8.464 0 0 1 5.7 2.257l-2.193 2.038A5.27 5.27 0 0 0 9.09 3.4a5.882 5.882 0 0 0-.2 11.76h.124a5.091 5.091 0 0 0 5.248-4.057L14.3 11H9V8h8.34c.066.543.095 1.09.088 1.636-.086 5.053-3.463 8.449-8.4 8.449l-.186-.002Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {CONSTANTS.STRINGS.SIGN_IN_FORM_GOOGLE_SIGN_IN_LABEL}
                </Button>

                {signInState && signInState.error && (
                  <div
                    className="p-4 mb-4 text-sm text-red-800 rounded bg-destructive/10"
                    role="alert"
                  >
                    <span className="font-medium">Sign in error!</span>
                    {` Please check
                    your credentials and try again!`}
                  </div>
                )}

                <p className="text-sm font-light text-muted-foreground ">
                  {CONSTANTS.STRINGS.SIGN_IN_FORM_TO_SIGN_UP_MESSAGE}
                  <Link
                    to={CONSTANTS.ROUTES.SIGN_UP.path()}
                    className="font-medium text-primary hover:underline ml-2"
                  >
                    {CONSTANTS.STRINGS.SIGN_UP_FORM_SUBMIT_BUTTON}
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SignInPage;
