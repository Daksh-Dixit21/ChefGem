import chefGemLogo from "./images/chef-gem-icon.png"

export default function Header() {
    return (
        <header>
            <img src={chefGemLogo}/>
            <h1>Chef Gem</h1>
        </header>
    )
}