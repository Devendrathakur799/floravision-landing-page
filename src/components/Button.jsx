function Button({
children,
className="",
type="button"
}){

return(

<button
type={type}
className={`

bg-[#2D5A27]
hover:bg-green-700
duration-300
px-6
py-3
rounded-full
font-medium
text-white
${className}

`}
>

{children}

</button>

);

}

export default Button;