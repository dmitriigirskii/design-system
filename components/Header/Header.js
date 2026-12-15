import DeliveryTruckSpeedIcon from "../../icons/rounded/DeliveryTruckSpeed.js";
import LocationOnIcon from "../../icons/rounded/LocationOn.js";
import RestartAltIcon from "../../icons/rounded/RestartAlt.js";
import VerifiedUserIcon from "../../icons/rounded/VerifiedUser.js";
import Nav from "../Nav/Nav.js";
import TopLine from "../TopLine/TopLine.js";
import styles from "./Header.module.css";

export default function Header({ className = "" }) {
    return (
        <header className={`${styles.header} ${className}`.trim()}>
            <div className={styles.topLineWrapper}>
                <TopLine
                    locationIcon={<LocationOnIcon />}
                    deliveryIcon={<DeliveryTruckSpeedIcon />}
                    returnIcon={<RestartAltIcon />}
                    gearIcon={<VerifiedUserIcon />}
                />
            </div>
            <div className={styles.navigationWrapper}>
                <Nav />
            </div>
        </header>
    );
}
