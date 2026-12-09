import { CompositeScreenProps } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList, RootBottomTabParamList } from '../../../types/NavigationType';
import PasswordForm from '../../../components/PasswordForm';
import Authentication from '../../../api/authentication';
import asyncStorage from '../../../core/helpers/asyncStorage';
import { EDGES } from '../../../styles/metrics';
import styles from './styles';

interface PasswordEditionProps extends CompositeScreenProps<
StackScreenProps<RootStackParamList, 'PasswordEdition'>,
StackScreenProps<RootBottomTabParamList>
> {}

const PasswordEdition = ({ route, navigation }: PasswordEditionProps) => {
  const { userId } = route.params;

  const goBack = () => {
    navigation.goBack();
  };

  const savePassword = async (password: string) => {
    // the session of this device is kept, the other ones are removed
    const { refreshToken } = await asyncStorage.getRefreshToken();
    await Authentication.updatePassword(userId, { local: { password }, ...(refreshToken && { refreshToken }) });
    goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={EDGES}>
      <PasswordForm goBack={goBack} onPress={savePassword} />
    </SafeAreaView>
  );
};

export default PasswordEdition;
