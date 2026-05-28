import { Image } from "expo-image";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

const CATEGORIES = [
    { icon: 'apps-outline', label: 'Category' },
    { icon: 'git-compare-outline', label: 'Compare' },
    { icon: 'pricetag-outline', label: 'Sales event' },
    { icon: 'gift-outline', label: 'Offers' },
]

const CategoryIcons = () => (
    <View className="flex-row justify-around px-4 py-6 bg-white">
        {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.label} className="items-center gap-2">
                <View className="w-14 h-14 rounded-[18px] bg-purple-100 items-center justify-center">
                    <Ionicons name={cat.icon as any} size={24} color='#8b4fff' />
                </View>
                <Text className="text-xs text-gray-500 font-medium">{cat.label}</Text>
            </TouchableOpacity>
        ))}
    </View>
)

const ProductCard = ({ product }: any) => {
    const colorCount = product?.tags?.length || Math.floor(Math.random() * 8) + 2

    return (
        <View
            className="bg-white rounded-[20px] p-3.5 w-[47%]"
            style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 8,
                elevation: 3,
            }}
        >
            <TouchableOpacity className="absolute top-3 right-3 z-10">
                <Ionicons name='heart-outline' size={20} color='#aaa' />
            </TouchableOpacity>
            <Image
                source={{ uri: product?.thumbnail }}
                className="w-full rounded-xl mb-2.5 bg-gray-50"
                style={{ height: 120 }}
                contentFit='contain'
            />
            <Text className="text-sm font-semibold text-gray-900 leading-snug mb-1.5" numberOfLines={2}>
                {product?.title}
            </Text>
            <View className="bg-gray-100 rounded-full self-start px-2.5 py-0.5 mb-2.5">
                <Text className="text-xs text-gray-500 font-medium">{colorCount} Colors</Text>
            </View>
            <View className="flex-row justify-between items-center">
                <Text className="text-base font-bold text-gray-900">${product?.price}</Text>
                <TouchableOpacity className="bg-[#8b4fff] rounded-xl w-8 h-8 items-center justify-center">
                    <Ionicons name='add' size={18} color='#fff' />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const List = ({ products }: any) => {
    return (
        <ScrollView
            className="flex-1 bg-gray-50"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
        >
            <CategoryIcons />

           
            <View className="flex-row justify-between items-center px-5 pt-5 pb-3 bg-gray-50">
                <Text className="text-xl font-bold text-gray-900">New Arrivals</Text>
                <TouchableOpacity className="bg-[#8b4fff] rounded-full px-4 py-1.5">
                    <Text className="text-white font-semibold text-sm">View All</Text>
                </TouchableOpacity>
            </View>

            
            <View className="flex-row flex-wrap px-3 gap-3">
                {(products || []).slice(0, 10).map((item: any) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </View>
        </ScrollView>
    )
}

export default List;