import { useRoute } from "@react-navigation/native";
import { Text } from "react-native";

export default function ListDetailScreen() {

    const route = useRoute()
    const ItemId = route.params
    console.log(ItemId)
    return (
        <Text>ListDetialScreen</Text>
    )
}