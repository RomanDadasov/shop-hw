import { Text, TextInput, TouchableOpacity, View, Dimensions } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image';

const Header = ({ product }: any) => {
    const width = Dimensions.get('screen').width

    return (
        <View className="bg-[#8b4fff] pt-14 pb-7 px-5 rounded-b-[36px]">

            <View className="flex-row justify-between items-center mb-6">
                <Text className="text-white text-2xl font-black tracking-widest">SHOPIN</Text>
                <View className="flex-row gap-2 items-center">
                    <View className="bg-white rounded-2xl w-40 h-11 flex-row items-center px-3">
                        <Ionicons name='search-outline' size={18} color='#999' style={{ marginRight: 6 }} />
                        <TextInput
                            className="flex-1 text-base text-gray-800"
                            placeholder='Search'
                            placeholderTextColor='#aaa'
                        />
                    </View>

                    <TouchableOpacity className="bg-white rounded-2xl w-11 h-11 items-center justify-center">
                        <Ionicons name='camera-outline' size={26} color='#333' />
                    </TouchableOpacity>
                </View>
            </View>


            {product && (
                <View
                    className="bg-white rounded-3xl flex-row items-center self-center p-4 gap-3"
                    style={{
                        width: width - 40,
                    }}
                >
                    <Image
                        contentFit='contain'
                        className="rounded-2xl border border-gray-100"
                        style={{ width: 120, height: 100, backgroundColor: '#f7f7f7' }}
                        source={{ uri: product?.thumbnail }}
                    />
                    <View className="flex-1 gap-1">
                        <Text className="text-sm text-gray-400 font-normal">Introducing</Text>
                        <Text className="text-base font-bold text-gray-900 leading-snug">{product?.title}</Text>
                        <TouchableOpacity className="bg-black rounded-xl px-4 py-2 self-start mt-1">
                            <Text className="text-white font-semibold text-sm">Buy Now</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}


            <View className="flex-row justify-center gap-1.5 mt-5">
                {[0, 1, 2, 3, 4].map((i) => (
                    <View
                        key={i}
                        className={`h-2 rounded-full ${i === 0 ? 'w-5 bg-white' : 'w-2 bg-white/40'}`}
                    />
                ))}
            </View>
        </View>
    )
}

export default Header