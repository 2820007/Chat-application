import { useState } from "react"
import {ShipWheelIcon} from "lucide-react"
import { Link } from "react-router"
import useSignUp from "../hooks/useSignUp.js"





const SignUpPage = () => {

  const [signupData,setSignupData]=useState({
    "fullName":"",
    "email":"",
    "password":""

  })


  const {error,isPending,signUpMutation}=useSignUp()

  const handleSubmit=(e)=>{
    e.preventDefault()
    signUpMutation(signupData)

  }
  return (
   <>
  <div className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="forest">
  <div className="flex flex-col lg:flex-row w-full max-w-5xl mx-auto rounded-xl shadow-lg overflow-hidden border border-white bg-base-200">

    {/* Left Side - Form */}
    <div className="w-full lg:w-1/2 p-8 flex flex-col bg-base-100">
      {/* Logo */}
      <div className="mb-4 flex items-center justify-start gap-2">
        <ShipWheelIcon className="size-9 text-primary" />
        <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          TransLingo
        </span>
      </div>
      {/* Error message if any */}

      {
        error && (
          <div className="alert alert-error mb-4">
            <span>{error?.response?.data?.message || "something went wrong..."}</span>
          </div>
        )
      }

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Create an Account</h2>
          <p className="text-sm opacity-70">
            Join TransLingo and start your language learning adventure!
          </p>
        </div>

        {/* Full Name */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Full Name</span>
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="input input-bordered w-full"
            value={signupData.fullName}
            onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
            required
          />
        </div>

        {/* Email */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full"
            value={signupData.email}
            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
            required
          />
        </div>

        {/* Password */}
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="input input-bordered w-full"
            value={signupData.password}
            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
            required
          />
          <p className="text-xs opacity-70 mt-1">
            Password must be at least 6 characters long
          </p>
        </div>
        

        {/* Terms */}
        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-2">
            <input type="checkbox" className="checkbox checkbox-sm" required />
            <span className="text-xs leading-tight">
              I agree to the{" "}
            </span>
            <span className="text-primary hover:underline">terms of service</span>{" "}
            and{" "}
            <span className="text-primary hover:underline">privacy policy</span>
          </label>
        </div>

        {/* Submit */}
        <button className="btn btn-primary w-full" type="submit">
         {isPending ? (
          <>
          <span className="loading loading-spinner loading-xs "> Loading</span>
          Loading.....
          </>
         ) :
         (
          "Create Account"
         )
         }
        </button> 

        <p className="text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>

    {/* Right Side - Illustration */}
    <div className="hidden lg:flex w-full lg:w-1/2  text-primary-content items-center justify-center">
      <div className="max-w-md p-8">
        <div className="relative aspect-square max-w-sm mx-auto">
          <img
            src="/i.png"
            alt="Language connection illustration"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-center space-y-3 mt-6">
          <h2 className="text-xl font-semibold">
            Connect with language partners worldwide
          </h2>
          <p className="opacity-80">
            Practice conversations, make friends, and improve your language skills together
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

   
   </>
  )
}

export default SignUpPage