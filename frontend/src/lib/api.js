import {axiosInstance} from "../lib/axios.js"


// ✅ Sign up
export const signUp = async (signupData) => {
  const response = await axiosInstance.post("/auth/register", signupData);
  return response.data;
};

// ✅ Login
export const login = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);
  return response.data;
};

// ✅ Logout
export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

// ✅ Get logged-in user
export const getAuthUsers = async () => {
  try {
    const res = await axiosInstance.get("/auth/me");
    return res.data;
  } catch (error) {
    console.log("error in getAuthUsers", error);
    return null;
  }
};

// ✅ Complete onboarding
export const completeOnboarding = async (userData) => {
  const response = await axiosInstance.post("/auth/onboarding", userData);
  return response.data;
};

// ✅ Friends
export async function getUserFriends() {
  const response = await axiosInstance.get("/users/friends");
  return response.data;
}

// ✅ Recommended users
export async function getRecommendedUsers() {
  const response = await axiosInstance.get("/users");
  return response.data;
}

// ✅ Outgoing friend requests
export async function getOutgoingFriendReqs() {
  const response = await axiosInstance.get("/users/outgoing-friend-request");
  return response.data;
}

// ✅ Send friend request
export async function sendFriendRequest(userId) {
  const response = await axiosInstance.post(`/users/friends-request/${userId}`);
  return response.data;
}

// ✅ Accept friend request
export async function acceptFriendRequest(userId) {
  const response = await axiosInstance.put(`/users/friends-request/${userId}/accept`);
  return response.data;
}

// ✅ Incoming friend requests
export async function getFriendRequests() {
  const response = await axiosInstance.get("/users/friends-request" ,{
     withCredentials: true,
  });
  
  return response.data;
}


export async function getStreamToken(){
  const response=await axiosInstance.get("/chat/token")
  return response.data
}



export const getVideoToken = async () => {
  try {
    const res = await axiosInstance.get("http://localhost:9002/api/video/token", {
      withCredentials: true, // if using cookies/session
    });
    return res.data; // { token: "..." }
  } catch (err) {
    console.error("Error fetching video token:", err);
    return { token: null };
  }
};