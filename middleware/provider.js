import { useproviderStore } from "~/stores/provider";

export default defineNuxtRouteMiddleware((to, from) => {
    if (process.server) return;

    const providerStore = useproviderStore();
    
    // If the user is logged in
    if (providerStore.isLoggedIn === true) {

        const provider = providerStore.getProvider;

        // Redirect logged-in users away from the auth routes
        if (to.path.startsWith("/auth") && to.path !== "/") {
            return navigateTo("/"); // Avoid navigating to the current path
        }

        // Check if provider exists and has a parent_id
        if (provider && provider.parent_id != null) {
            
            // Contact Us permission
            if (!provider.contact_us_permission && to.path.includes("/contact") && to.path !== "/") {
                return navigateTo("/"); // Avoid navigating to the same path
            }

            // Orders permission
            if (!provider.orders_permission && to.path.includes("/orders") && to.path !== "/") {
                return navigateTo("/"); // Avoid navigating to the same path
            }

            // Add Employee permission
            if (!provider.add_employee_permission && to.path.includes("/employees") && to.path !== "/") {
                return navigateTo("/"); // Avoid navigating to the same path
            }
        }

        return; // Allow navigation if no conditions match
    } 
    
    // If the user is not logged in
    else if (providerStore.isLoggedIn !== true ){
        const restrictedPaths = ["/", "/orders", "/notifications", "/employees"];
        if (to.path.startsWith(restrictedPaths)) {
            return navigateTo("/auth/login"); // Prevent redirect to the same login route
        }
    }
});
