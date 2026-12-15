
import styles from "./TopLine.module.css";
import CallIcon from "../../icons/rounded/Call";

const defaultIcon = <CallIcon width={20} height={20} color="var(--calcite, #dcdcdc)" />;

export default function TopLine({
    className = "",
    address = "123 Court Ave, Riverside, CA",
    deliveryIcon = defaultIcon,
    gearIcon = defaultIcon,
    locationIcon = defaultIcon,
    official = "Official Tennis Center Gear",
    phone = "(555) 321-4860",
    phoneHref = "tel:+15553214860",
    propReturn = "30-Day Returns",
    returnIcon = defaultIcon,
    shipping = "Free Shipping on Orders $75+",
    title = "Riverside Tennis Center",
}) {
    return (
        <div className={`${styles.topLine} ${className}`.trim()}>
            <div className={styles.address}>
                <div className={styles.venue}>
                    <span className={styles.icon}>{locationIcon}</span>
                    <span className={styles.text} title={title}>{title}</span>
                </div>
                <span className={styles.divider} aria-hidden="true" />
                <span className={`${styles.text} ${styles.streetAddress}`} title={address}>{address}</span>
            </div>

            <div className={styles.promises}>
                <div className={styles.promise}>
                    <span className={styles.icon}>{deliveryIcon}</span>
                    <span>{shipping}</span>
                </div>
                <div className={styles.promise}>
                    <span className={styles.icon}>{returnIcon}</span>
                    <span>{propReturn}</span>
                </div>
                <div className={styles.promise}>
                    <span className={styles.icon}>{gearIcon}</span>
                    <span>{official}</span>
                </div>
            </div>

            <a className={styles.phone} href={phoneHref}>
                <span className={styles.icon}>{defaultIcon}</span>
                <span>{phone}</span>
            </a>
        </div>
    );
}
