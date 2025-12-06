import react from "react";
import { StyleSheet, Text, View, Button, Alert } from 'react-native'
import RazorpayCheckout from "react-native-razorpay";

export default function App(){
  const razorpay_key = process.env.EXPO_PUBLIC_RAZORPAY_KEY;
  const handlePayment =()=>{
    const options = {
      description: "Sample payment",
      image: "your company logo link",
      currency: "INR",
      key: razorpay_key,
      amount: '100', // 1 INR in paise
      name: "your company name",
      prefill: {
        email:'user@gmail.com',
        contact: '123456789',
        name: 'user name'
      },
      theme: {
        color: '#d36060ff'
      }
    }

    RazorpayCheckout.open(options).then((data)=>{
      //handle success
      Alert.alert(`Success: ${data.razorpay_payment_id}`)
    }).catch((error)=>{
      Alert.alert(`Error: ${error.code} | ${error.description}`);
    })
  }

  return(
    <View style={styles.container}>
      <Text>Pay 1 INR</Text>
      <Button title="Pay now" onPress={handlePayment}/>
    </View>
  );
}



const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#fff",
    alignItems: 'center',
    justifyContent: 'center',
  }
})