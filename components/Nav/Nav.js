import KeyboardArrowDownIcon from "../../icons/rounded/KeyboardArrowDown.js";
import styles from "./Nav.module.css";

export default function Nav({
    className = "",
    apparel = "Apparel",
    categories = "Categories",
    equipment = "Equipment",
    home = "Home",
    shop = "Shop",
    tennisCenter = "Tennis Center",
}) {
    const items = [
        { key: "home", label: home },
        { key: "shop", label: shop, hasDropdown: true },
        { key: "categories", label: categories, hasDropdown: true },
        { key: "apparel", label: apparel, hasDropdown: true },
        { key: "equipment", label: equipment, hasDropdown: true },
        { key: "tennisCenter", label: tennisCenter },
    ];

    return (
        <nav className={`${styles.nav} ${className}`.trim()} aria-label="Main navigation">
            {items.map(({ key, label, hasDropdown }) => (
                <div className={hasDropdown ? styles.dropdownItem : styles.item} key={key}>
                    <span>{label}</span>
                    {hasDropdown && <KeyboardArrowDownIcon width={16} height={16} className={styles.dropdownIcon} />}
                </div>
            ))}
        </nav>
    );
}
