import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Linking,
  Platform,
} from 'react-native';

// --- CONFIGURAÇÃO E DADOS ---

// Dados de exemplo para o CV
const CV_DATA = {

  profile: {
    name: 'Clark Kent',
    title: 'Repórter de Jornal',
    photoUrl: 'https://preview.redd.it/a-clark-appreciation-post-a-k-a-a-bunch-of-cute-handsome-v0-7qod7kzs35ma1.jpg?width=640&crop=smart&auto=webp&s=4b8e760cdd7b2fbeaedc643fa397737b57c6f007', // Imagem de perfil placeholder
  },

  about: 'Repórter honesto e dedicado, com anos de experiência em escrita e investigação de campo.',

  experience: [
    {
      id: 1,
      company: 'Planeta Diário',
      position: 'Repórter',
      period: '1986 - Presente',
      description: 'Trabalho como repórter na investigação e divulgação da verdade e justiça.',
      details: 'Inúmeros casos de importância global divulgados e revelados ao mundo.',
    },
    {
      id: 2,
      company: 'GWBS - TV',
      position: 'Repórter de TV',
      period: '1971 - 1986',
      description: 'Trabalho como âncora e repórter de campo em diversas matérias jornalísticas.',
      details: 'Cobertura de eventos importantes e entrevistas com figuras públicas relevantes.',
    },
  ],

  education: [
    {
      institution: 'Metropolis University',
      course: 'Jornalismo',
      year: '4 anos',
    },
    {
      institution: 'Central Kansas A&M',
      course: 'Literatura',
      year: '4 anos',
    },
  ],

  skills: [
    { name: 'Escrita', level: 95, type: 'hard' },
    { name: 'Investigação', level: 95, type: 'hard' },
    { name: 'Física', level: 95, type: 'hard' },
    { name: 'Química', level: 95, type: 'hard' },
    { name: 'Literatura', level: 95, type: 'hard' },
    { name: 'História', level: 95, type: 'hard' },
    { name: 'Geografia', level: 95, type: 'hard' },
    { name: 'Relações Internacionais', level: 95, type: 'hard' },
    { name: 'Filosofia', level: 95, type: 'hard' },
    { name: 'Sociologia', level: 95, type: 'hard' },
    { name: 'Comunicação', level: 95, type: 'soft' },
    { name: 'Iniciativa', level: 95, type: 'soft' },
    { name: 'Rapidez', level: 95, type: 'soft' },
    { name: 'Trabalho em Equipe', level: 95, type: 'soft' },
  ],

  contact: {
    email: 'kentclark@email.com',
    phone: '+06 38 11804-1938',
    linkedin: 'https://pt.wikipedia.org/wiki/Action_Comics_1',
    github: 'https://pt.wikipedia.org/wiki/Superman',
    website: 'https://dc.fandom.com/wiki/Superman_(Clark_Kent)',
  },
};

// --- COMPONENTES AUXILIARES ---

// Componente para a barra de proficiência de habilidades
const SkillBar = ({ name, level }) => {
  return (
    <View style={styles.skillItem}>
      <Text style={styles.skillName}>{name}</Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${level}%` }]} />
      </View>
      <Text style={styles.skillLevel}>{level}%</Text>
    </View>
  );
};

// Componente para um link externo
const ExternalLink = ({ label, url, icon }) => {
  // Garantir que Linking.openURL seja seguro (principalmente para web)
  const handlePress = () => Linking.openURL(url).catch(err => console.error('Erro ao abrir link:', err));

  // Substitua os ícones por emojis ou placeholders simples em um ambiente de arquivo único
  const getIcon = (iconName) => {
    switch(iconName) {
      case 'linkedin': return '🔗';
      case 'github': return '👨‍💻';
      case 'website': return '🌐';
      default: return '➡️';
    }
  }

  return (
    <TouchableOpacity onPress={handlePress} style={styles.contactLink}>
      <Text style={styles.contactLinkText}>{getIcon(icon)} {label}</Text>
    </TouchableOpacity>
  );
};

// --- TELAS PRINCIPAIS ---

// 1. Tela de Detalhes da Experiência
const ExperienceDetailScreen = ({ experience, onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.detailScrollContent}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'< Voltar ao CV'}</Text>
        </TouchableOpacity>

        <Text style={styles.detailTitle}>{experience.position}</Text>
        <Text style={styles.detailSubtitle}>{experience.company}</Text>
        <Text style={styles.detailPeriod}>{experience.period}</Text>
        
        <View style={styles.sectionDivider} />

        <Text style={styles.detailContentTitle}>Resumo da Função:</Text>
        <Text style={styles.detailContent}>{experience.description}</Text>

        <Text style={styles.detailContentTitle}>Principais Conquistas:</Text>
        <Text style={styles.detailContent}>{experience.details}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// 2. Tela Principal do CV
const MainCVScreen = ({ onExperienceSelect, data }) => {

  // SEÇÃO 1: CABEÇALHO (Foto, Nome, Título)
  const HeaderSection = () => (
    <View style={styles.header}>
      <Image source={{ uri: data.profile.photoUrl }} style={styles.profileImage} />
      <View style={styles.headerTextContainer}>
        <Text style={styles.name}>{data.profile.name}</Text>
        <Text style={styles.title}>{data.profile.title}</Text>
      </View>
    </View>
  );

  // SEÇÃO 2: SOBRE (Resumo/Objetivo)
  const AboutSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>SOBRE</Text>
      <Text style={styles.aboutText}>{data.about}</Text>
    </View>
  );

  // SEÇÃO 3: EXPERIÊNCIA PROFISSIONAL (Lista Clicável)
  const ExperienceList = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>EXPERIÊNCIA PROFISSIONAL</Text>
      {data.experience.map((exp) => (
        <TouchableOpacity
          key={exp.id}
          style={styles.listItem}
          onPress={() => onExperienceSelect(exp)}
        >
          <Text style={styles.itemTitle}>{exp.position}</Text>
          <Text style={styles.itemSubtitle}>{exp.company} | {exp.period}</Text>
          <Text style={styles.itemDescription} numberOfLines={2}>{exp.description}</Text>
          <Text style={styles.linkText}>Ver Detalhes</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  // SEÇÃO 4: FORMAÇÃO ACADÊMICA
  const AcademicList = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>FORMAÇÃO ACADÊMICA</Text>
      {data.education.map((edu, index) => (
        <View key={index} style={styles.listItem}>
          <Text style={styles.itemTitle}>{edu.course}</Text>
          <Text style={styles.itemSubtitle}>{edu.institution}</Text>
          <Text style={styles.itemPeriod}>{edu.year}</Text>
        </View>
      ))}
    </View>
  );

  // SEÇÃO 5: HABILIDADES (Soft e Hard Skills com indicadores)
  const SkillsSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>HABILIDADES</Text>
      <View style={styles.skillTypeContainer}>
        <Text style={styles.skillTypeTitle}>Hard Skills</Text>
        {data.skills.filter(s => s.type === 'hard').map((skill, index) => (
          <SkillBar key={index} name={skill.name} level={skill.level} />
        ))}
      </View>
      <View style={styles.skillTypeContainer}>
        <Text style={styles.skillTypeTitle}>Soft Skills</Text>
        {data.skills.filter(s => s.type === 'soft').map((skill, index) => (
          <SkillBar key={index} name={skill.name} level={skill.level} />
        ))}
      </View>
    </View>
  );

  // SEÇÃO 6: CONTATOS
  const ContactSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>CONTATOS</Text>
      <View style={styles.contactItem}>
        <Text style={styles.contactLabel}>📧 E-mail:</Text>
        <Text style={styles.contactValue}>{data.contact.email}</Text>
      </View>
      <View style={styles.contactItem}>
        <Text style={styles.contactLabel}>📱 Telefone/WhatsApp:</Text>
        <Text style={styles.contactValue}>{data.contact.phone}</Text>
      </View>
      
      <View style={styles.contactLinksContainer}>
        <ExternalLink label="LinkedIn" url={data.contact.linkedin} icon="linkedin" />
        <ExternalLink label="GitHub" url={data.contact.github} icon="github" />
        <ExternalLink label="Website Pessoal" url={data.contact.website} icon="website" />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <HeaderSection />
        <AboutSection />
        <ExperienceList />
        <AcademicList />
        <SkillsSection />
        <ContactSection />
        <View style={{height: 50}} />
      </ScrollView>
    </SafeAreaView>
  );
};


// --- COMPONENTE PRINCIPAL (App) ---
const { width } = Dimensions.get('window');

export default function App() {
  const [selectedExperience, setSelectedExperience] = useState(null);

  // Função para abrir a tela de detalhes da experiência
  const handleExperienceSelect = (experience) => {
    setSelectedExperience(experience);
  };

  // Função para voltar à tela principal
  const handleBack = () => {
    setSelectedExperience(null);
  };

  // Renderização Condicional: Se houver uma experiência selecionada, mostre a tela de detalhes.
  if (selectedExperience) {
    return (
      <ExperienceDetailScreen
        experience={selectedExperience}
        onBack={handleBack}
      />
    );
  }

  // Caso contrário, mostre a tela principal do CV
  return <MainCVScreen onExperienceSelect={handleExperienceSelect} data={CV_DATA} />;
}

// --- ESTILOS ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dce7f8ff', // Light background
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  scrollContent: {
    paddingHorizontal: width * 0.05, // 5% padding for responsiveness
    paddingBottom: 20,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E7FF',
    marginBottom: 10,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 15,
    borderWidth: 3,
    borderColor: '#0000FF', // Primary color border
  },
  headerTextContainer: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  title: {
    fontSize: 16,
    color: '#0000FF',
    fontWeight: '500',
    marginTop: 4,
  },

  // General Section Styles
  section: {
    paddingVertical: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0000FF',
    marginBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E7FF',
    paddingBottom: 5,
  },

  // About Section Styles
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
  },

  // List Item Styles (Experience and Education)
  listItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2, // Android shadow
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 2,
  },
  itemPeriod: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  itemDescription: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 6,
  },
  linkText: {
    color: '#0000FF',
    fontWeight: '600',
    marginTop: 8,
    alignSelf: 'flex-end',
    textDecorationLine: 'underline',
  },

  // Skills Section Styles
  skillTypeContainer: {
    marginBottom: 15,
  },
  skillTypeTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    textDecorationLine: 'underline',
  },
  skillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  skillName: {
    width: width * 0.35, // 35% width for name
    fontSize: 14,
    color: '#4B5563',
  },
  progressBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#0000FF',
    borderRadius: 4,
  },
  skillLevel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0000FF',
    width: 30,
    textAlign: 'right',
  },

  // Contact Section Styles
  contactItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginRight: 5,
  },
  contactValue: {
    fontSize: 14,
    color: '#4B5563',
  },
  contactLinksContainer: {
    flexDirection: 'column',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E7FF',
    paddingTop: 10,
  },
  contactLink: {
    paddingVertical: 5,
  },
  contactLinkText: {
    color: '#0000FF',
    fontSize: 14,
    fontWeight: '500',
  },

  // Experience Detail Screen Styles
  detailScrollContent: {
    paddingHorizontal: width * 0.05,
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    marginBottom: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#6C63FF',
    fontWeight: '600',
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 5,
  },
  detailSubtitle: {
    fontSize: 18,
    color: '#4B5563',
    fontWeight: '500',
  },
  detailPeriod: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 5,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#E0E7FF',
    marginVertical: 20,
  },
  detailContentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0000FF',
    marginTop: 15,
    marginBottom: 5,
  },
  detailContent: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4B5563',
    marginBottom: 10,
  },
});
