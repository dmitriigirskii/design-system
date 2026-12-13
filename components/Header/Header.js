import styles from "./Header.module.css";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Categories", href: "/categories" },
    { label: "Apparel", href: "/apparel" },
    { label: "Equipment", href: "/equipment" },
    { label: "Tennis Center", href: "/tennis-center" },
];

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.topBar}>
                <div className={`${styles.topBarContent} ${styles.container}`}>
                    <address className={styles.address}>
                        <span className={styles.venue}>Riverside Tennis Center</span>
                        <span className={styles.addressDivider} aria-hidden="true" />
                        <span className={styles.streetAddress}>123 Court Ave, Riverside, CA</span>
                    </address>

                    <ul className={styles.promises} aria-label="Store benefits">
                        <li>Free Shipping on Orders $75+</li>
                        <li>30-Day Returns</li>
                        <li>Official Tennis Center Gear</li>
                    </ul>

                    <a className={styles.phone} href="tel:+15553214860">
                        (555) 321-4860
                    </a>
                </div>
            </div>

            <div className={styles.navigationBar}>
                <div className={`${styles.navigationContent} ${styles.container}`}>
                    <a className={styles.brand} href="/" aria-label="Postarts Online Shop home">
                        <span className={styles.brandName}>Postarts</span>
                        <span className={styles.brandDivider} aria-hidden="true" />
                        <span className={styles.brandDescriptor}>Online Shop</span>
                    </a>

                    <nav className={styles.navigation} aria-label="Main navigation">
                        {navigation.map(({ label, href }) => (
                            <a className={styles.navigationLink} href={href} key={label}>
                                {label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
}
