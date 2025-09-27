import { create } from "zustand";


// Load user from localStorage initially
const getInitialUser = () => {
  const savedUser = localStorage.getItem("users");
  return savedUser ? JSON.parse(savedUser) : null;
};

const useAuthStore = create((set) => ({
    user: getInitialUser(), // current logged in user
    register: (name, email, password) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        set({ user: newUser });
    },
    login: (email, password) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        // console.log(users);
        //
        const foundUser = users.find(user => user.email === email && user.password === password);
        //    console.log(foundUser);
        if (foundUser) {
            set({ user: foundUser });
            return true;
        }
        return false;
    },
    logout: () => set({ user: null }),
}));

export default useAuthStore;
