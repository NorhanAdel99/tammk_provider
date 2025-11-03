import { defineStore } from "pinia";

// Axios
const axios = useApi();

export const useGlobalStore = defineStore("global", {
  id: 'global',
  state: () => ({
    socials: [],
    mac_address: null,
    providerName: '',
    location_id: null,
    needLogin: null,
    cartCount: null,
    cities: [],
    home:null,
    terms:null

  }),
  actions: {
    // update_location(location) { this.location_id = location },
 
     getCities(){
      axios
        .get("/cities")
        .then((res) => {
          console.log(res.data);
          if (res.data.key === "success") {
            this.cities = res.data.data;
            console.log(this.cities)
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getHome(){
      axios
        .get("user/home")
        .then((res) => {
          console.log(res.data);
          if (res.data.key === "success") {
            this.home = res.data.data;
            
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    get_terms(){
      axios.get(`provider/terms`).then((res) => {
        if (res.data.key == "success") {
          this.terms = res.data.data.content
        }
      })
    },
  },
 
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
