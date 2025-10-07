import { useMutation, useQueryClient } from "@tanstack/react-query"
import { signUp } from "../lib/api.js"
import toast from "react-hot-toast"
import { useNavigate } from "react-router"


const useSignUp = () => {
      const queryClient=useQueryClient()
        const navigate=useNavigate()

   const { mutate, isPending, error } = useMutation( {
    mutationFn:signUp,
    onSuccess: (data) => {
      toast.success(data?.message || "Registration successful...")
      queryClient.invalidateQueries({ queryKey: ["authUser"] })

      navigate("/login")
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Something went wrong...")
    }
  })

  return {error,isPending,signUpMutation:mutate}
    
}

export default useSignUp