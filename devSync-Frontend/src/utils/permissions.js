export const hasRoles = (allowedRoles)=>{
    const roles = JSON.parse(localStorage.getItem("roles")) || [];
    console.log(roles);
    return allowedRoles.includes(roles);

}