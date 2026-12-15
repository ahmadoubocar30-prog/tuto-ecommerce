import { useState } from "react"
import { useForm } from "react-hook-form"

export default function Auth(){
    const [mode, setMode]= useState("signup")
    const {register,handleSubmit,formState:{errors}}=useForm()

    function onSubmit(){
        alert('signed up')
    }

    return (
        <div className="page">
        <div className="container">
            <div className="auth-container">
                <h1 className="page-title">{mode==="signup"? "Sign up" : "Login"}</h1>
                <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text" className="form-input" id="username" placeholder="Enter your username"
                            {...register("username",{required:"username is required"})}
                        />
                        {errors.username && <span className="form-error">{errors.username.message} </span>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="form-input" id="email" placeholder="Enter your Email"
                            {...register("email",{required:"Email is required"})}
                        />
                        {errors.email && <span className="form-error">{errors.email.message} </span>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="Password" className="form-input" id="password" placeholder="Enter your password"
                             {...register("password",{required:"Email is required",
                                                    minLength:{
                                                        value: 6,
                                                        message:"password must be at least 6  chars"
                                                    },
                                                    maxLength:{
                                                        value: 12,
                                                        message:"password must be at most 12 chars"
                                                    }
                             })}
                        />
                        {errors.password && <span className="form-error">{errors.password.message} </span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-large">{mode==="signup"? "Sign up" : "Login"}</button>
                </form>
                <div className="auth-switch">
                   {mode==="signup" ?<p> Already have an account? <span className="auth-link" onClick={()=> setMode("login")}>Login</span></p>
                                    : <p> Don't have an account? <span className="auth-link" onClick={()=> setMode("signup")}>Sign up</span></p>
                                        }
                </div>
            </div>
        </div>    
        </div>
    )
}