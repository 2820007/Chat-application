import { useMutation, useQueryClient } from '@tanstack/react-query'

import { logout } from '../lib/api.js'
import toast from 'react-hot-toast'

const useLogout = () => {

     const  queryClient=useQueryClient()

    const {mutate}=useMutation({
        mutationFn:logout,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey: ["authUser"]})
            toast.success("Logout successfully..")
        }
    })
  return {logoutMutation:mutate}
}

export default useLogout