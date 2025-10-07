import { useQuery } from '@tanstack/react-query'
import { getAuthUsers } from '../lib/api.js'


const useAuthUser = () => {

    const authUser=useQuery({
    queryKey:["authUser"],
    queryFn:getAuthUsers,
    retry:false, //auth check
  })

  return {isLoading: authUser.isLoading, authUser:authUser.data?.user}
}

export default useAuthUser