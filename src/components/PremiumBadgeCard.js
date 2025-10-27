import withPremiumBadge from "../HOC/withPremiumBadge";
import VideoCard from "./VideoCard";

// Create enhanced version
const PremiumBadgeCard = withPremiumBadge(VideoCard);


export default PremiumBadgeCard;