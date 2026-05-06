import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const AnimatedEmoji = ({ emoji, delay }) => {
  const translateY = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -10,
          duration: 1000,
          delay: delay,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.Text style={[styles.emoji, { transform: [{ translateY }] }]}>
      {emoji}
    </Animated.Text>
  );
};

export default function HomeScreen() {
  const [selectedDayOpinion, setSelectedDayOpinion] = useState('Lunes');
  const [rating, setRating] = useState(3);
  const [comment, setComment] = useState('');
  const [showToast, setShowToast] = useState(false);

  const submitOpinion = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setComment('');
    setRating(5);
  };

  const days = [
    { name: 'Lunes', color: '#FF6B6B', bg: '#FFE8E8', icon: '🔴' },
    { name: 'Martes', color: '#2ECC71', bg: '#E8F8F0', icon: '🟢' },
    { name: 'Miércoles', color: '#F1C40F', bg: '#FEF9E7', icon: '🟡' },
    { name: 'Jueves', color: '#E67E22', bg: '#FDF2E9', icon: '🟠' },
    { name: 'Viernes', color: '#9B59B6', bg: '#F5EEF8', icon: '🟣' },
  ];

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="light" />
      <ScrollView style={styles.container} bounces={false}>
        {/* HERO */}
        <LinearGradient
          colors={['#957af7ff', '#977cfcff', '#EBEBD3', '#9BC1BC']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroContent}>
            <View style={styles.schoolBadge}>
              <Text style={styles.schoolBadgeText}>🏫 COLEGIO R.M.P.</Text>
            </View>
            <Text style={styles.heroTitle}>
              Organisation of{'\n'}
              <Text style={styles.heroTitleSpan}>School Meals</Text> 🍽️
            </Text>
            <Text style={styles.heroSub}>Tu menú escolar organizado, ¡todos los días!</Text>
            <View style={styles.foodEmojis}>
              <AnimatedEmoji emoji="🍝" delay={0} />
              <AnimatedEmoji emoji="🥗" delay={200} />
              <AnimatedEmoji emoji="🍞" delay={400} />
              <AnimatedEmoji emoji="🥤" delay={600} />
              <AnimatedEmoji emoji="🍓" delay={800} />
            </View>
          </View>
        </LinearGradient>

        {/* WELCOME */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>
            👋 ¡Bienvenido, <Text style={styles.welcomeTitleSpan}>Estudiante</Text>!
          </Text>
          <Text style={styles.welcomeText}>
            Esta aplicación te permite ver el <Text style={styles.boldText}>menú del día</Text> de tu colegio de forma clara y divertida. Cada día de la semana tiene sus propios colores para que puedas identificar rápidamente qué hay de comer. También puedes darnos tu opinión sobre la comida y consultar el horario de almuerzo de tu salón.
          </Text>
          <View style={styles.highlightBox}>
            <Text style={styles.highlightText}>
              🕐 Los almuerzos se sirven en el horario asignado a tu salón. ¡Revisa tu turno abajo!
            </Text>
          </View>
        </View>

        {/* SCHEDULES */}
        <Text style={styles.sectionTitle}>
          🕐 Horarios por <Text style={styles.lilacText}>Salón</Text>
        </Text>
        <Text style={styles.scheduleSubtitle}>Desliza para ver todos los horarios 👉</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.schedulesScroll}>
          {[
            { room: 'Salón 01', time: '12:00 – 13:00', grade: 'Grado 6°', color: '#957af7' },
            { room: 'Salón 02', time: '12:15 – 13:00', grade: 'Grado 7°', color: '#4ECDC4' },
            { room: 'Salón 03', time: '12:30 – 13:00', grade: 'Grado 8°', color: '#A855F7' },
            { room: 'Salón 04', time: '12:45 – 13:00', grade: 'Grado 9°', color: '#5DADE2' },
            { room: 'Salón 05', time: '12:50 – 13:00', grade: 'Grados 10° – 11°', color: '#2BC0E4' },
          ].map((item, index) => (
            <View key={index} style={[styles.schedCard, { borderTopColor: item.color }]}>
              <Text style={styles.schedRoom}>{item.room}</Text>
              <Text style={styles.schedTime}>{item.time}</Text>
              <Text style={styles.schedGrade}>{item.grade}</Text>
            </View>
          ))}
        </ScrollView>

        {/* MENU SECTION */}
        <Text style={styles.sectionTitle}>
          📅 Menú de la <Text style={styles.lilacText}>Semana</Text>
        </Text>
        <View style={styles.menuSection}>
          {/* LUNES */}
          <DayCard
            day="Lunes"
            tagline="¡Arranca la semana con energía!"
            icon="🔴"
            color="#FF6B6B"
            studentCount={300}
            meals={[
              { icon: '🍝', type: 'Plato principal', name: 'Pasta con pollo al ajillo', badge: '🔥 Caliente', badgeBg: '#FFE8E8', badgeColor: '#CC3333' },
              { icon: '🍞', type: 'Acompañamiento', name: 'Pan integral', badge: '🌾 Fresh', badgeBg: '#FFE8E8', badgeColor: '#CC3333' },
              { icon: '🥭', type: 'Bebida', name: 'Jugo de mango natural', badge: '🍹 Natural', badgeBg: '#FFE8E8', badgeColor: '#CC3333' },
            ]}
          />
          {/* MARTES */}
          <DayCard
            day="Martes"
            tagline="¡Vitaminas y color en tu plato!"
            icon="🟢"
            color="#2ECC71"
            studentCount={200}
            meals={[
              { icon: '🍲', type: 'Plato principal', name: 'Sopa de verduras con res', badge: '♨️ Caliente', badgeBg: '#E8F8F0', badgeColor: '#1a7a72' },
              { icon: '🍚', type: 'Acompañamiento', name: 'Arroz blanco con ensalada', badge: '🥗 Fresco', badgeBg: '#E8F8F0', badgeColor: '#1a7a72' },
              { icon: ' Pineapple ', iconRaw: '🍍', type: 'Bebida', name: 'Jugo de piña con hierbabuena', badge: '🍹 Natural', badgeBg: '#E8F8F0', badgeColor: '#1a7a72' },
            ]}
          />
          {/* MIERCOLES */}
          <DayCard
            day="Miércoles"
            tagline="¡A mitad de semana, más rico!"
            icon="🟡"
            color="#F1C40F"
            studentCount={280}
            meals={[
              { icon: '🍗', type: 'Plato principal', name: 'Pollo asado con papas criollas', badge: '🔥 Caliente', badgeBg: '#FEF9E7', badgeColor: '#9A7D0A' },
              { icon: '🥦', type: 'Acompañamiento', name: 'Brócoli al vapor con limón', badge: '💚 Saludable', badgeBg: '#FEF9E7', badgeColor: '#9A7D0A' },
              { icon: '🍊', type: 'Bebida', name: 'Jugo de mandarina natural', badge: '🍹 Natural', badgeBg: '#FEF9E7', badgeColor: '#9A7D0A' },
            ]}
          />
          {/* JUEVES */}
          <DayCard
            day="Jueves"
            tagline="¡Ya casi es viernes, disfruta!"
            icon="🟠"
            color="#E67E22"
            studentCount={250}
            meals={[
              { icon: '🥘', type: 'Plato principal', name: 'Bandeja de frijoles con carne', badge: '♨️ Caliente', badgeBg: '#FDF2E9', badgeColor: '#A04000' },
              { icon: '🍌', type: 'Acompañamiento', name: 'Patacones con hogao', badge: '🌽 Típico', badgeBg: '#FDF2E9', badgeColor: '#A04000' },
              { icon: '🍋', type: 'Bebida', name: 'Limonada de coco', badge: '🍹 Natural', badgeBg: '#FDF2E9', badgeColor: '#A04000' },
            ]}
          />
          {/* VIERNES */}
          <DayCard
            day="Viernes"
            tagline="¡Fin de semana, a celebrar bien!"
            icon="🟣"
            color="#9B59B6"
            studentCount={320}
            meals={[
              { icon: '🐟', type: 'Plato principal', name: 'Filete de pescado con arroz', badge: '🐠 Del mar', badgeBg: '#F5EEF8', badgeColor: '#633974' },
              { icon: '🥗', type: 'Acompañamiento', name: 'Ensalada fresca de temporada', badge: '🌿 Fresco', badgeBg: '#F5EEF8', badgeColor: '#633974' },
              { icon: '🍓', type: 'Bebida', name: 'Jugo de fresa con leche', badge: '🍹 Natural', badgeBg: '#F5EEF8', badgeColor: '#633974' },
            ]}
          />
        </View>

        {/* OPINION SECTION */}
        <View style={styles.opinionSection}>
          <View style={styles.opinionCard}>
            <Text style={styles.opinionTitle}>💬 Tu Opinión Cuenta</Text>
            <Text style={styles.opinionSub}>¿Cómo estuvo la comida de hoy? ¡Cuéntanos! Tu opinión ayuda a mejorar el menú para todos.</Text>

            <Text style={styles.label}>¿De qué día quieres opinar?</Text>
            <View style={styles.daySelector}>
              {days.map((day) => (
                <TouchableOpacity
                  key={day.name}
                  style={[
                    styles.dayBtn,
                    { backgroundColor: selectedDayOpinion === day.name ? day.color : day.bg },
                    selectedDayOpinion === day.name && styles.selectedDayBtn,
                  ]}
                  onPress={() => setSelectedDayOpinion(day.name)}
                >
                  <Text style={[styles.dayBtnText, { color: selectedDayOpinion === day.name ? 'white' : day.color }]}>
                    {day.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>¿Cuántas estrellas le das?</Text>
            <View style={styles.starRating}>
              {[1, 2, 3, 4, 5].map((s) => (
                <TouchableOpacity key={s} onPress={() => setRating(s)}>
                  <Text style={[styles.star, rating >= s ? styles.starActive : styles.starInactive]}>
                    ⭐
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.opinionInput}
              multiline
              numberOfLines={3}
              placeholder="Escribe aquí tu comentario... ¿Qué fue lo mejor? ¿Qué mejorarías?"
              value={comment}
              onChangeText={setComment}
            />

            <TouchableOpacity style={styles.submitBtn} onPress={submitOpinion}>
              <LinearGradient
                colors={['#957af7', '#A855F7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.submitBtnGradient}
              >
                <Text style={styles.submitBtnText}>🚀 Enviar Mi Opinión</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>🏫 Colegio R.M.P.</Text>
          <Text style={styles.footerEmojis}>🍽️ 🥗 🍹 🍞 🥘</Text>
          <Text style={styles.footerText}>Organisation of School Meals · Todos los derechos reservados</Text>
          <Text style={styles.footerHeart}>Hecho con ❤️ para los estudiantes</Text>
        </View>
      </ScrollView>

      {/* TOAST */}
      {showToast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>✅ ¡Opinión enviada! ¡Gracias!</Text>
        </View>
      )}
    </View>
  );
}

const DayCard = ({ day, tagline, icon, color, meals, studentCount }) => {
  return (
    <View style={styles.dayCard}>
      <View style={[styles.dayHeader, { backgroundColor: color }]}>
        <Text style={styles.dayIcon}>{icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.dayName}>{day}</Text>
          <Text style={styles.dayTagline}>{tagline}</Text>
        </View>
        <View style={styles.studentCountBadge}>
          <Text style={styles.studentCountText}>👥 {studentCount} comieron</Text>
        </View>
      </View>
      <View style={styles.dayBody}>
        {meals.map((meal, index) => (
          <View key={index} style={styles.mealRow}>
            <Text style={styles.mealIcon}>{meal.iconRaw || meal.icon}</Text>
            <View style={styles.mealInfo}>
              <Text style={[styles.mealType, { color: color }]}>{meal.type}</Text>
              <Text style={styles.mealName}>{meal.name}</Text>
            </View>
            <View style={[styles.mealBadge, { backgroundColor: meal.badgeBg }]}>
              <Text style={[styles.mealBadgeText, { color: meal.badgeColor }]}>{meal.badge}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  container: {
    flex: 1,
  },
  hero: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    overflow: 'hidden',
  },
  heroContent: {
    alignItems: 'center',
    zIndex: 1,
  },
  schoolBadge: {
    backgroundColor: 'white',
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginBottom: 15,
    ...Platform.select({
      ios: { shadowColor: '#957af7', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10 },
      android: { elevation: 5 },
    }),
  },
  schoolBadgeText: {
    color: '#957af7',
    fontFamily: 'FredokaOne',
    fontSize: 14,
    letterSpacing: 1,
  },
  heroTitle: {
    fontFamily: 'FredokaOne',
    fontSize: 38,
    color: 'white',
    textAlign: 'center',
    lineHeight: 42,
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
    marginBottom: 10,
  },
  heroTitleSpan: {
    color: '#E0B0FF',
  },
  heroSub: {
    fontFamily: 'NunitoSemiBold',
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 20,
  },
  foodEmojis: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 10,
  },
  emoji: {
    fontSize: 32,
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 6 },
      android: { elevation: 3 },
    }),
  },
  welcomeCard: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 24,
    padding: 24,
    borderLeftWidth: 8,
    borderLeftColor: '#957af7',
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.08, shadowRadius: 30 },
      android: { elevation: 8 },
    }),
  },
  welcomeTitle: {
    fontFamily: 'FredokaOne',
    fontSize: 22,
    color: '#333',
    marginBottom: 12,
  },
  welcomeTitleSpan: {
    color: '#957af7',
  },
  welcomeText: {
    fontFamily: 'Nunito',
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
  },
  boldText: {
    fontFamily: 'NunitoBold',
  },
  highlightBox: {
    backgroundColor: '#F3E8FF',
    borderRadius: 12,
    padding: 15,
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#957af7',
    borderStyle: 'dashed',
  },
  highlightText: {
    fontFamily: 'NunitoBold',
    color: '#6D28D9',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontFamily: 'FredokaOne',
    fontSize: 24,
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  lilacText: {
    color: '#957af7',
  },
  scheduleSubtitle: {
    fontFamily: 'FredokaOne',
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 15,
  },
  schedulesScroll: {
    paddingLeft: 20,
    paddingRight: 10,
    paddingBottom: 20,
  },
  schedCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: 150,
    marginRight: 12,
    alignItems: 'center',
    borderTopWidth: 5,
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 15 },
      android: { elevation: 4 },
    }),
  },
  schedRoom: {
    fontFamily: 'FredokaOne',
    fontSize: 18,
    color: '#333',
  },
  schedTime: {
    fontFamily: 'NunitoBold',
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  schedGrade: {
    fontFamily: 'Nunito',
    fontSize: 11,
    color: '#888',
    marginTop: 4,
  },
  menuSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  dayCard: {
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: 'white',
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 20 },
      android: { elevation: 6 },
    }),
  },
  dayHeader: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  dayIcon: {
    fontSize: 32,
  },
  dayName: {
    fontFamily: 'FredokaOne',
    fontSize: 22,
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  dayTagline: {
    fontFamily: 'NunitoBold',
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
  dayBody: {
    padding: 16,
  },
  mealRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    borderStyle: 'dashed',
  },
  mealIcon: {
    fontSize: 24,
    width: 40,
  },
  mealInfo: {
    flex: 1,
  },
  mealType: {
    fontFamily: 'NunitoExtraBold',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  mealName: {
    fontFamily: 'NunitoBold',
    fontSize: 15,
    color: '#333',
  },
  mealBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 50,
  },
  mealBadgeText: {
    fontFamily: 'NunitoBold',
    fontSize: 11,
  },
  opinionSection: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  opinionCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20 },
      android: { elevation: 6 },
    }),
  },
  opinionTitle: {
    fontFamily: 'FredokaOne',
    fontSize: 22,
    color: '#333',
    marginBottom: 8,
  },
  opinionSub: {
    fontFamily: 'Nunito',
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  label: {
    fontFamily: 'NunitoBold',
    fontSize: 13,
    color: '#555',
    marginBottom: 10,
  },
  daySelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  dayBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 50,
    opacity: 0.7,
  },
  selectedDayBtn: {
    opacity: 1,
    ...Platform.select({
      ios: { shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  dayBtnText: {
    fontFamily: 'NunitoBold',
    fontSize: 13,
  },
  starRating: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  star: {
    fontSize: 32,
  },
  starActive: {
    opacity: 1,
  },
  starInactive: {
    opacity: 0.2,
  },
  opinionInput: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#EEE',
    borderRadius: 12,
    padding: 15,
    fontFamily: 'Nunito',
    fontSize: 14,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  submitBtn: {
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#957af7', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 15 },
      android: { elevation: 8 },
    }),
  },
  submitBtnGradient: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  submitBtnText: {
    fontFamily: 'FredokaOne',
    fontSize: 18,
    color: 'white',
  },
  footer: {
    backgroundColor: '#2d3436',
    padding: 40,
    alignItems: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  footerTitle: {
    fontFamily: 'FredokaOne',
    fontSize: 20,
    color: 'white',
    marginBottom: 10,
  },
  footerEmojis: {
    fontSize: 24,
    marginBottom: 15,
  },
  footerText: {
    fontFamily: 'Nunito',
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
  },
  footerHeart: {
    fontFamily: 'Nunito',
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 5,
  },
  toast: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#2ecc71',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 50,
    ...Platform.select({
      ios: { shadowColor: '#2ecc71', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 25 },
      android: { elevation: 10 },
    }),
  },
  toastText: {
    fontFamily: 'FredokaOne',
    color: 'white',
    fontSize: 14,
  },
  studentCountBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  studentCountText: {
    fontFamily: 'NunitoBold',
    fontSize: 12,
    color: 'white',
  },
});
